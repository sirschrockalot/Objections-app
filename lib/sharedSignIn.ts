/**
 * What shared sign-in does for a verified company email. A new allowed-domain email gets an
 * account (never an admin one); a deactivated account is never revived; an optional canary list
 * limits who may use shared sign-in while it is being rolled out.
 */
export type SharedPlan = 'use' | 'create' | 'inactive' | 'not_allowed';

export function parseList(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function allowedDomains(env: Record<string, string | undefined> = process.env): string[] {
  const configured = parseList(env.AUTH_ALLOWED_EMAIL_DOMAINS);
  return configured.length > 0 ? configured : ['presidentialdigs.com'];
}

export function emailInDomains(email: string, domains: string[]): boolean {
  const e = email.trim().toLowerCase();
  const at = e.lastIndexOf('@');
  return at > 0 && domains.includes(e.slice(at + 1));
}

export function sharedPlan(input: {
  email: string;
  domains: string[];
  canary: string[];
  existing: { isActive: boolean } | null;
}): SharedPlan {
  const email = input.email.trim().toLowerCase();
  if (!emailInDomains(email, input.domains)) return 'not_allowed';
  if (input.canary.length > 0 && !input.canary.includes(email)) return 'not_allowed';
  if (input.existing) return input.existing.isActive ? 'use' : 'inactive';
  return 'create';
}
