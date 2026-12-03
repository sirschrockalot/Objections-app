import { allowedDomains, emailInDomains, parseList, sharedPlan } from '@/lib/sharedSignIn';

describe('shared sign-in plan', () => {
  const domains = ['presidentialdigs.com'];
  it('parses lists and defaults the domain', () => {
    expect(parseList(' A@x.com, b@x.com ,')).toEqual(['a@x.com', 'b@x.com']);
    expect(allowedDomains({})).toEqual(['presidentialdigs.com']);
    expect(allowedDomains({ AUTH_ALLOWED_EMAIL_DOMAINS: 'Other.com' })).toEqual(['other.com']);
  });
  it('matches the domain exactly', () => {
    expect(emailInDomains('A@PresidentialDigs.com', domains)).toBe(true);
    expect(emailInDomains('a@evilpresidentialdigs.com', domains)).toBe(false);
    expect(emailInDomains('a@presidentialdigs.com.evil.io', domains)).toBe(false);
  });
  it('uses an active account, creates a missing one, never revives an inactive one', () => {
    expect(sharedPlan({ email: 'a@presidentialdigs.com', domains, canary: [], existing: { isActive: true } })).toBe('use');
    expect(sharedPlan({ email: 'a@presidentialdigs.com', domains, canary: [], existing: null })).toBe('create');
    expect(sharedPlan({ email: 'a@presidentialdigs.com', domains, canary: [], existing: { isActive: false } })).toBe('inactive');
  });
  it('refuses other domains and people outside the canary list', () => {
    expect(sharedPlan({ email: 'a@gmail.com', domains, canary: [], existing: null })).toBe('not_allowed');
    expect(sharedPlan({ email: 'a@presidentialdigs.com', domains, canary: ['b@presidentialdigs.com'], existing: { isActive: true } })).toBe('not_allowed');
    expect(sharedPlan({ email: 'b@presidentialdigs.com', domains, canary: ['b@presidentialdigs.com'], existing: null })).toBe('create');
  });
});
