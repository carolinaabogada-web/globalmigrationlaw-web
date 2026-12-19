import { describe, expect, it, vi } from 'vitest';
import getConfig from '@/i18n/request';

vi.mock('next-intl/server', () => ({ getRequestConfig: (fn: unknown) => fn }));
const config = getConfig as unknown as (p: { requestLocale: Promise<string | undefined> }) => Promise<unknown>;

describe('i18n request config', () => {
  it('uses the requested language, or Spanish when it is unknown', async () => {
    await expect(config({ requestLocale: Promise.resolve('ar') })).resolves.toEqual({ locale: 'ar', messages: {} });
    await expect(config({ requestLocale: Promise.resolve('fr') })).resolves.toMatchObject({ locale: 'es' });
    await expect(config({ requestLocale: Promise.resolve(undefined) })).resolves.toMatchObject({ locale: 'es' });
  });
});
