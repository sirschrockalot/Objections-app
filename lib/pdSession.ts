/**
 * Shared Presidential Digs sign-in (identity only). Verifies the `pd_session` cookie against
 * the login service's JWKS and asks login whether it is still live, so a sign-out in any app
 * ends this one too. The app keeps its own users and admin flag.
 */
import { createRemoteJWKSet, jwtVerify, errors } from 'jose';

export const PD_COOKIE = 'pd_session';

export { sharedSessionEnabled } from './sharedFlag';

export function loginBase(): string {
  return (process.env.PD_LOGIN_URL?.trim() || 'https://login.presidentialdigs.com').replace(/\/$/, '');
}

export interface PdUser {
  sub: string;
  email: string;
  name: string;
}

export type PdSessionResult =
  | { status: 'ok'; user: PdUser }
  | { status: 'none' } // no cookie, invalid, or signed out
  | { status: 'unknown' }; // login unreachable: neither signed in nor out

type Keys = Parameters<typeof jwtVerify>[1];
type FetchLike = typeof fetch;

let remoteKeys: ReturnType<typeof createRemoteJWKSet> | undefined;
function defaultKeys(): Keys {
  remoteKeys ??= createRemoteJWKSet(new URL('/.well-known/jwks.json', loginBase()), {
    cooldownDuration: 600_000,
    timeoutDuration: 3000,
  });
  return remoteKeys as Keys;
}

async function checkWithLogin(token: string, fetchImpl: FetchLike): Promise<PdSessionResult> {
  try {
    const res = await fetchImpl(`${loginBase()}/session`, {
      headers: { cookie: `${PD_COOKIE}=${token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (res.status === 401) return { status: 'none' };
    if (res.status !== 200) return { status: 'unknown' };
    const body = (await res.json()) as { authenticated?: boolean; user?: Partial<PdUser> };
    if (!body.authenticated || typeof body.user?.sub !== 'string' || typeof body.user.email !== 'string') {
      return { status: 'none' };
    }
    return { status: 'ok', user: { sub: body.user.sub, email: body.user.email.toLowerCase(), name: String(body.user.name ?? '') } };
  } catch {
    return { status: 'unknown' };
  }
}

export async function resolvePdSession(
  token: string | undefined,
  deps: { keys?: Keys; fetch?: FetchLike } = {}
): Promise<PdSessionResult> {
  if (!token) return { status: 'none' };
  const fetchImpl = deps.fetch ?? fetch;
  try {
    const { payload } = await jwtVerify(token, (deps.keys ?? defaultKeys()) as never, {
      algorithms: ['ES256'],
      issuer: loginBase(),
      audience: 'presidentialdigs',
    });
    if (typeof payload.sub !== 'string' || typeof payload.email !== 'string') return { status: 'none' };
    const user = { sub: payload.sub, email: payload.email.toLowerCase(), name: String(payload.name ?? '') };
    const live = await checkWithLogin(token, fetchImpl);
    // Unknown (503 or network): trust the still-valid signed token.
    return live.status === 'unknown' ? { status: 'ok', user } : live;
  } catch (error) {
    if (error instanceof errors.JWTExpired) return checkWithLogin(token, fetchImpl);
    if (error instanceof errors.JWKSTimeout || (error instanceof Error && error.name === 'TypeError')) return { status: 'unknown' };
    return { status: 'none' };
  }
}

/** Server-side POST /logout at login, forwarding the cookie. True when login confirmed. */
export async function logoutAtLogin(token: string | undefined, fetchImpl: FetchLike = fetch): Promise<boolean> {
  if (!token) return true;
  try {
    const res = await fetchImpl(`${loginBase()}/logout`, {
      method: 'POST',
      headers: { cookie: `${PD_COOKIE}=${token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
