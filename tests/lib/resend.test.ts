import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('getResendClient', () => {
  beforeEach(() => vi.resetModules());

  it('fails clearly without an API key', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    const { getResendClient } = await import('@/lib/resend');
    expect(() => getResendClient()).toThrow('RESEND_API_KEY');
  });

  it('creates the client once', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test');
    const { getResendClient } = await import('@/lib/resend');
    expect(getResendClient()).toBe(getResendClient());
  });
});
