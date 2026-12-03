import { NextRequest, NextResponse } from 'next/server';
import { logoutAtLogin, PD_COOKIE } from '@/lib/pdSession';
import { sharedSessionEnabled } from '@/lib/sharedFlag';
import { cookieValue } from '@/lib/cookieHeader';

/** Ends the suite session at login (server-side, so no CORS) and clears the shared cookie. */
export async function POST(request: NextRequest) {
  if (!sharedSessionEnabled()) return NextResponse.json({ ok: true });
  await logoutAtLogin(cookieValue(request, PD_COOKIE));
  const response = NextResponse.json({ ok: true });
  response.cookies.set({ name: PD_COOKIE, value: '', path: '/', domain: '.presidentialdigs.com', maxAge: 0 });
  return response;
}
