/**
 * Tests for /api/auth/shared (shared Presidential Digs sign-in exchange)
 */
jest.mock('@/lib/mongodb', () => ({ __esModule: true, default: jest.fn().mockResolvedValue({}) }));
jest.mock('@/lib/models/User', () => ({ __esModule: true, default: { findOne: jest.fn(), create: jest.fn() } }));
jest.mock('@/lib/models/UserActivity', () => ({ __esModule: true, default: { create: jest.fn() } }));
jest.mock('@/lib/jwt', () => ({ signToken: jest.fn(() => 'access'), signRefreshToken: jest.fn(() => 'refresh') }));
jest.mock('@/lib/rateLimiter', () => ({
  __esModule: true,
  createRateLimitMiddleware: jest.fn(() => jest.fn().mockResolvedValue({ allowed: true, remaining: 99 })),
  RATE_LIMITS: { auth: {}, read: {} },
}));
jest.mock('@/lib/errorHandler', () => ({ getSafeErrorMessage: jest.fn((_e, d) => d), logError: jest.fn() }));
jest.mock('bcryptjs', () => ({ __esModule: true, default: { hash: jest.fn().mockResolvedValue('hash') } }));
jest.mock('@/lib/pdSession', () => ({
  PD_COOKIE: 'pd_session',
  loginBase: () => 'https://login.presidentialdigs.com',
  resolvePdSession: jest.fn(),
}));
jest.mock('@/lib/sharedFlag', () => ({ sharedSessionEnabled: jest.fn() }));

import { NextRequest } from 'next/server';
import { POST } from '@/app/api/auth/shared/route';
import { createRateLimitMiddleware } from '@/lib/rateLimiter';
import User from '@/lib/models/User';
import { resolvePdSession } from '@/lib/pdSession';
import { sharedSessionEnabled } from '@/lib/sharedFlag';

const req = () => new NextRequest('http://localhost/api/auth/shared', { method: 'POST', headers: { cookie: 'pd_session=tok' } });
const record = (over: Record<string, unknown> = {}) => ({
  _id: { toString: () => 'u1' },
  username: 'a@presidentialdigs.com',
  email: 'a@presidentialdigs.com',
  createdAt: new Date('2026-01-01'),
  isActive: true,
  isAdmin: false,
  save: jest.fn(),
  ...over,
});
// beforeEach clears mock history, so grab the limiter the route created at load time now.
const limiter = (createRateLimitMiddleware as jest.Mock).mock.results[0].value as jest.Mock;
const ok = { status: 'ok', user: { sub: 's', email: 'a@presidentialdigs.com', name: 'A' } };

beforeEach(() => {
  jest.clearAllMocks();
  delete process.env.SHARED_SESSION_ALLOWED_EMAILS;
  (sharedSessionEnabled as jest.Mock).mockReturnValue(true);
});

describe('POST /api/auth/shared', () => {
  it('is 404 when shared sign-in is off', async () => {
    (sharedSessionEnabled as jest.Mock).mockReturnValue(false);
    expect((await POST(req())).status).toBe(404);
  });
  it('is 401 with the login address when not signed in at login', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue({ status: 'none' });
    const res = await POST(req());
    expect(res.status).toBe(401);
    expect((await res.json()).loginUrl).toBe('https://login.presidentialdigs.com');
  });
  it('does not count signed-out probes against the login limit', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue({ status: 'none' });
    await POST(req());
    await POST(req());
    expect(limiter).not.toHaveBeenCalled();
  });
  it('fails open (404) when login is unreachable', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue({ status: 'unknown' });
    expect((await POST(req())).status).toBe(404);
  });
  it('signs in an existing user, keeping the admin flag', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue(ok);
    (User.findOne as jest.Mock).mockResolvedValue(record({ isAdmin: true }));
    const res = await POST(req());
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.token).toBe('access');
    expect(body.user.isAdmin).toBe(true);
    expect(User.create).not.toHaveBeenCalled();
  });
  it('creates a non-admin account for a new company email', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue(ok);
    (User.findOne as jest.Mock).mockResolvedValue(null);
    (User.create as jest.Mock).mockResolvedValue(record());
    const res = await POST(req());
    expect(res.status).toBe(200);
    const made = (User.create as jest.Mock).mock.calls[0][0];
    expect(made.isAdmin).toBeUndefined();
    expect(made.passwordHash).toBe('hash');
  });
  it('refuses a deactivated user and other domains', async () => {
    (resolvePdSession as jest.Mock).mockResolvedValue(ok);
    (User.findOne as jest.Mock).mockResolvedValue(record({ isActive: false }));
    expect((await POST(req())).status).toBe(403);
    (resolvePdSession as jest.Mock).mockResolvedValue({ status: 'ok', user: { sub: 's', email: 'a@gmail.com', name: '' } });
    (User.findOne as jest.Mock).mockResolvedValue(null);
    expect((await POST(req())).status).toBe(403);
    expect(User.create).not.toHaveBeenCalled();
  });
  it('honours the optional canary list', async () => {
    process.env.SHARED_SESSION_ALLOWED_EMAILS = 'b@presidentialdigs.com';
    (resolvePdSession as jest.Mock).mockResolvedValue(ok);
    (User.findOne as jest.Mock).mockResolvedValue(record());
    expect((await POST(req())).status).toBe(403);
  });
});
