import { describe, expect, it } from 'vitest';
import { SITE_URL, localizedUrl, pageAlternates } from '@/lib/seo';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { LEGAL_SLUGS } from '@/lib/legal';

describe('seo urls', () => {
  it('prefixes every language but Spanish', () => {
    expect(localizedUrl('/equipo', 'es')).toBe(`${SITE_URL}/equipo`);
    expect(localizedUrl('/equipo', 'ar')).toBe(`${SITE_URL}/ar/equipo`);
  });

  it('gives the canonical of the language and all the alternates', () => {
    expect(pageAlternates('/equipo', 'en')).toEqual({
      canonical: `${SITE_URL}/en/equipo`,
      languages: {
        es: `${SITE_URL}/equipo`,
        en: `${SITE_URL}/en/equipo`,
        ar: `${SITE_URL}/ar/equipo`,
        'x-default': `${SITE_URL}/equipo`,
      },
    });
  });
});

describe('sitemap and robots', () => {
  it('lists every public page, booking and legal ones included', () => {
    expect(sitemap().map((entry) => entry.url)).toEqual(
      [
        '',
        '/especialidades',
        '/equipo',
        '/quienes-somos',
        '/reservar-consulta',
        ...LEGAL_SLUGS.map((slug) => `/${slug}`),
      ].map((path) => `${SITE_URL}${path}`),
    );
  });

  it('keeps the studio out of search engines', () => {
    expect(robots()).toEqual({
      rules: [{ userAgent: '*', allow: '/', disallow: '/studio' }],
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });
});
