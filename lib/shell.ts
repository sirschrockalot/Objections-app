/**
 * Suite shell (`<pd-shell>`) kill switch. Read per request (the layout renders dynamically), so a
 * Heroku config change applies on restart with no rebuild. Default off.
 */
export function shellEnabled(): boolean {
  return process.env.SHELL_ENABLED?.trim().toLowerCase() === 'true';
}

export const SHELL_SCRIPT_URL = 'https://shell.presidentialdigs.com/v1/shell.js';
export const SHELL_BREADCRUMB = 'Practice › Objections';
