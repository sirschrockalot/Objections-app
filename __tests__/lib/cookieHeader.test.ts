import { cookieValue } from '@/lib/cookieHeader';

const withCookie = (c: string | null) => ({ headers: { get: () => c } });

describe('cookieValue', () => {
  it('finds one cookie among several', () => {
    expect(cookieValue(withCookie('a=1; pd_session=tok.en; b=2'), 'pd_session')).toBe('tok.en');
  });
  it('does not match a longer name or a missing cookie', () => {
    expect(cookieValue(withCookie('xpd_session=no'), 'pd_session')).toBeUndefined();
    expect(cookieValue(withCookie(null), 'pd_session')).toBeUndefined();
  });
});
