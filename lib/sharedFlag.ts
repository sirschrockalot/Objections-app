/** Is shared Presidential Digs sign-in on? Read at request time, so a Heroku config change applies on restart. */
export function sharedSessionEnabled(): boolean {
  return process.env.SHARED_SESSION_ENABLED?.trim().toLowerCase() === 'true';
}
