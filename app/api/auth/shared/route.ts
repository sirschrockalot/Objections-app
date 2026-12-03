import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import UserActivity from '@/lib/models/UserActivity';
import { signToken, signRefreshToken } from '@/lib/jwt';
import { createRateLimitMiddleware, RATE_LIMITS } from '@/lib/rateLimiter';
import { getSafeErrorMessage, logError } from '@/lib/errorHandler';
import { loginBase, PD_COOKIE, resolvePdSession } from '@/lib/pdSession';
import { sharedSessionEnabled } from '@/lib/sharedFlag';
import { cookieValue } from '@/lib/cookieHeader';
import { allowedDomains, parseList, sharedPlan } from '@/lib/sharedSignIn';

const authRateLimit = createRateLimitMiddleware(RATE_LIMITS.auth);

/**
 * Exchanges the shared Presidential Digs session cookie for this app's own tokens.
 * 200 signed in (same body as /api/auth/login) · 401 not signed in at login, `loginUrl` says where
 * · 403 not allowed or deactivated · 404 shared sign-in is off (use the password form).
 */
export async function POST(request: NextRequest) {
  if (!sharedSessionEnabled()) {
    return NextResponse.json({ enabled: false }, { status: 404 });
  }
  try {
    const session = await resolvePdSession(cookieValue(request, PD_COOKIE));
    if (session.status === 'unknown') {
      // Login is unreachable: fail open to the password form rather than lock people out.
      return NextResponse.json({ enabled: false }, { status: 404 });
    }
    if (session.status !== 'ok') {
      return NextResponse.json({ enabled: true, loginUrl: loginBase() }, { status: 401 });
    }

    // Rate limit only real sign-ins. Signed-out visitors probe this route on every page load, and
    // counting those used up the login limit, which then hid the Presidential Digs button.
    const rateLimitResult = await authRateLimit(request);
    if (!rateLimitResult.allowed) return rateLimitResult.response!;

    await connectDB();
    const email = session.user.email;
    const existing = await User.findOne({ username: email });
    const plan = sharedPlan({
      email,
      domains: allowedDomains(),
      canary: parseList(process.env.SHARED_SESSION_ALLOWED_EMAILS),
      existing,
    });
    if (plan === 'not_allowed' || plan === 'inactive') {
      return NextResponse.json({ enabled: true, error: 'This account cannot use shared sign-in. Ask your manager.' }, { status: 403 });
    }

    let user = existing;
    if (plan === 'create') {
      // No usable password: this account signs in through Presidential Digs only.
      const passwordHash = await bcrypt.hash(randomBytes(32).toString('hex'), 12);
      try {
        user = await User.create({ username: email, email, passwordHash, createdAt: new Date(), isActive: true });
      } catch {
        // Two first requests can race; the loser reads the winner's record.
        user = await User.findOne({ username: email });
      }
    }
    if (!user || !user.isActive) {
      return NextResponse.json({ enabled: true, error: 'This account cannot use shared sign-in. Ask your manager.' }, { status: 403 });
    }

    user.lastLoginAt = new Date();
    await user.save();
    await UserActivity.create({
      userId: user._id.toString(),
      action: 'login',
      metadata: { username: user.username, via: 'shared' },
      timestamp: new Date(),
      userAgent: request.headers.get('user-agent') || undefined,
      url: request.headers.get('referer') || undefined,
    });

    const claims = { userId: user._id.toString(), isAdmin: user.isAdmin || false, email: user.username };
    return NextResponse.json({
      enabled: true,
      user: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        createdAt: user.createdAt.toISOString(),
        lastLoginAt: user.lastLoginAt.toISOString(),
        isActive: user.isActive,
        isAdmin: user.isAdmin || false,
        mustChangePassword: false,
      },
      token: signToken(claims),
      refreshToken: signRefreshToken(claims),
    });
  } catch (error: unknown) {
    logError('Shared sign-in', error);
    return NextResponse.json({ error: getSafeErrorMessage(error, 'Sign-in failed. Please try again later.') }, { status: 500 });
  }
}
