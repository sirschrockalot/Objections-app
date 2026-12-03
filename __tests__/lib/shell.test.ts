import { shellEnabled } from '@/lib/shell';

describe('shellEnabled', () => {
  const old = process.env.SHELL_ENABLED;
  afterEach(() => {
    if (old === undefined) delete process.env.SHELL_ENABLED;
    else process.env.SHELL_ENABLED = old;
  });
  it('is off unless explicitly true', () => {
    delete process.env.SHELL_ENABLED;
    expect(shellEnabled()).toBe(false);
    process.env.SHELL_ENABLED = '1';
    expect(shellEnabled()).toBe(false);
    process.env.SHELL_ENABLED = ' TRUE ';
    expect(shellEnabled()).toBe(true);
  });
});
