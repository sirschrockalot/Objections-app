/**
 * Browser side of shared Presidential Digs sign-in. Asks the server to swap the shared cookie for
 * this app's own tokens. Anything unexpected (flag off, network error) means "off": the password
 * form stays available exactly as before.
 */
import type { User } from './auth';

export type SharedResult =
  | { status: 'signed-in'; user: User }
  | { status: 'needs-login'; loginUrl: string }
  | { status: 'denied'; message: string }
  | { status: 'off' };

export async function trySharedSignIn(): Promise<SharedResult> {
  if (typeof window === 'undefined') return { status: 'off' };
  try {
    const res = await fetch('/api/auth/shared', { method: 'POST', credentials: 'same-origin' });
    if (res.status === 404) return { status: 'off' };
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && typeof data.loginUrl === 'string') return { status: 'needs-login', loginUrl: data.loginUrl };
    if (res.status === 403) return { status: 'denied', message: String(data.error ?? 'This account cannot use shared sign-in.') };
    if (res.ok && data.user && data.token) {
      localStorage.setItem('auth-token', data.token);
      if (data.refreshToken) localStorage.setItem('refresh-token', data.refreshToken);
      return { status: 'signed-in', user: data.user as User };
    }
    return { status: 'off' };
  } catch {
    return { status: 'off' };
  }
}

/** Ends the suite session at login. Best effort; never blocks sign-out. */
export async function endSharedSession(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    await fetch('/api/auth/shared/logout', { method: 'POST', credentials: 'same-origin' });
  } catch {
    // ignore
  }
}

export function loginLink(loginUrl: string): string {
  return `${loginUrl.replace(/\/$/, '')}/login?return=${encodeURIComponent(window.location.href)}`;
}
