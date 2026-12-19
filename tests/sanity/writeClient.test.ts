import { beforeEach, describe, expect, it, vi } from 'vitest';
import bookingAcceptance from '@/sanity/schemaTypes/documents/bookingAcceptance';

describe('getWriteClient', () => {
  beforeEach(() => vi.resetModules());

  it('needs the token and skips the CDN', async () => {
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', 'testproj');
    vi.stubEnv('SANITY_API_WRITE_TOKEN', '');
    const { getWriteClient } = await import('@/sanity/lib/writeClient');
    expect(() => getWriteClient()).toThrow('SANITY_API_WRITE_TOKEN');
    vi.stubEnv('SANITY_API_WRITE_TOKEN', 'test');
    expect(getWriteClient().config()).toMatchObject({ projectId: 'testproj', useCdn: false, token: 'test' });
  });
});

it('acceptance records cannot be edited in the studio', () => {
  expect(bookingAcceptance.readOnly).toBe(true);
});
