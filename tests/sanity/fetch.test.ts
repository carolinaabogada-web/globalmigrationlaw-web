import { describe, expect, it, vi } from 'vitest';
import { client } from '@/sanity/lib/client';
import {
  getAboutPage,
  getHomePage,
  getLegalPage,
  getSiteSettings,
  getSpecialtiesPage,
  getTeamPage,
} from '@/sanity/lib/fetch';
import * as queries from '@/sanity/lib/queries';

vi.mock('@/sanity/lib/client', () => ({ client: { fetch: vi.fn() } }));
const fetchMock = vi.mocked(client.fetch as unknown as (...args: unknown[]) => Promise<unknown>);

describe('sanity fetchers', () => {
  it.each([
    ['settings', getSiteSettings, queries.siteSettingsQuery],
    ['home', getHomePage, queries.homePageQuery],
    ['specialties', getSpecialtiesPage, queries.specialtiesPageQuery],
    ['team', getTeamPage, queries.teamPageQuery],
    ['about', getAboutPage, queries.aboutPageQuery],
  ])('fetches %s and refreshes every minute', async (_name, getter, query) => {
    fetchMock.mockResolvedValue({ ok: true });
    await expect(getter()).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(query, {}, { next: { revalidate: 60 } });
  });

  it('asks for a legal page by slug', async () => {
    fetchMock.mockResolvedValue(null);
    await getLegalPage('aviso-legal');
    expect(fetchMock).toHaveBeenCalledWith(queries.legalPageQuery, { slug: 'aviso-legal' }, expect.anything());
  });

  it('returns null instead of breaking the page when Sanity fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    fetchMock.mockRejectedValue(new Error('down'));
    await expect(getHomePage()).resolves.toBeNull();
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });
});
