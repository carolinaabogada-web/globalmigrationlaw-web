import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLegalPage } from '@/sanity/lib/fetch';
import { getLegalPageContent } from '@/lib/legal/page';
import type { LegalPtBlock } from '@/lib/legal/portableText';

vi.mock('@/sanity/lib/fetch', () => ({ getLegalPage: vi.fn() }));

const block = (text: string): LegalPtBlock => ({
  _type: 'block',
  _key: 'a',
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: 'b', text, marks: [] }],
});

describe('getLegalPageContent', () => {
  beforeEach(() => vi.mocked(getLegalPage).mockReset());

  it('uses the Sanity text when the page exists', async () => {
    vi.mocked(getLegalPage).mockResolvedValue({
      title: { es: 'Aviso legal (Sanity)', en: 'Legal notice (Sanity)' },
      updatedAt: '2027-01-15',
      body: { es: [block('es')], en: [block('en')] },
    });
    const content = await getLegalPageContent('aviso-legal', 'en');
    expect(content.title).toBe('Legal notice (Sanity)');
    expect(content.contentLocale).toBe('en');
    expect(content.body).toEqual([block('en')]);
    expect(content.updatedDate).toBe('15 January 2027');
  });

  it('shows the Spanish text when a translation is empty', async () => {
    vi.mocked(getLegalPage).mockResolvedValue({
      title: { es: 'Aviso legal' },
      updatedAt: '2027-01-15',
      body: { es: [block('es')], ar: [] },
    });
    const content = await getLegalPageContent('aviso-legal', 'ar');
    expect(content.contentLocale).toBe('es');
    expect(content.title).toBe('Aviso legal');
    expect(content.body).toEqual([block('es')]);
  });

  it('falls back to the texts in code when Sanity has no page', async () => {
    vi.mocked(getLegalPage).mockResolvedValue(null);
    const content = await getLegalPageContent('politica-de-cookies', 'es');
    expect(content.title).toBe('Política de cookies');
    expect(content.contentLocale).toBe('es');
    expect(content.body).toContainEqual(
      expect.objectContaining({ _type: 'legalDynamic', kind: 'cookieTable' }),
    );
  });
});
