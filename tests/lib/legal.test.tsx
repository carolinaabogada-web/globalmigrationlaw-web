import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { routing } from '@/i18n/routing';
import { COMPANY } from '@/lib/company';
import { LEGAL_SLUGS, getLegalDoc, getLegalStrings, isLegalSlug } from '@/lib/legal';
import { docToPortableText, inlineToPt } from '@/lib/legal/portableText';
import { LegalArticle } from '@/components/legal/LegalArticle';

function allText(slug: (typeof LEGAL_SLUGS)[number], locale: (typeof routing.locales)[number]) {
  const doc = getLegalDoc(slug, locale);
  return JSON.stringify(doc);
}

describe('legal content', () => {
  it('has every page in every language with the same structure as Spanish', () => {
    for (const slug of LEGAL_SLUGS) {
      const es = getLegalDoc(slug, 'es');
      for (const locale of routing.locales) {
        const doc = getLegalDoc(slug, locale);
        expect(doc.title).toBeTruthy();
        expect(doc.description).toBeTruthy();
        expect(doc.blocks.map((b) => b.type)).toEqual(es.blocks.map((b) => b.type));
      }
    }
  });

  it('leaves no placeholder from the draft unfilled', () => {
    for (const slug of LEGAL_SLUGS) {
      for (const locale of routing.locales) {
        const text = allText(slug, locale);
        expect(text).not.toMatch(/completar|\[proveedor|\[cookie de/i);
      }
    }
  });

  it('keeps the company data and cookie table as automatic blocks in every language', () => {
    for (const locale of routing.locales) {
      const kinds = (slug: (typeof LEGAL_SLUGS)[number]) =>
        getLegalDoc(slug, locale).blocks.flatMap((b) => (b.type === 'dynamic' ? [b.kind] : []));
      expect(kinds('aviso-legal')).toEqual(['companyDetails']);
      expect(kinds('politica-de-privacidad')).toEqual(['companyDetails']);
      expect(kinds('politica-de-cookies')).toEqual(['cookieTable']);

      const details = JSON.stringify(getLegalStrings(locale).companyDetails);
      for (const value of [COMPANY.legalName, COMPANY.cif, COMPANY.email, COMPANY.phone, COMPANY.registrySheet]) {
        expect(details).toContain(value);
      }
    }
  });

  it('names the hosting provider, Resend, GTM and LinkedIn', () => {
    const privacy = allText('politica-de-privacidad', 'es');
    expect(privacy).toContain('Vercel');
    expect(privacy).toContain('Resend');
    expect(allText('politica-de-cookies', 'es')).toContain('Google Tag Manager');
    const table = JSON.stringify(getLegalStrings('es').cookieTable);
    expect(table).toContain('LinkedIn');
    expect(table).toContain('gml_consent');
    expect(table).toContain('NEXT_LOCALE');
  });

  it('only recognises the four legal slugs', () => {
    expect(isLegalSlug('aviso-legal')).toBe(true);
    expect(isLegalSlug('equipo')).toBe(false);
  });

  it('adds a translation notice in English and Arabic only', () => {
    expect(getLegalStrings('es').translationNotice).toBeUndefined();
    expect(getLegalStrings('en').translationNotice).toBeTruthy();
    expect(getLegalStrings('ar').translationNotice).toBeTruthy();
  });
});

describe('LegalArticle', () => {
  function renderPage(slug: (typeof LEGAL_SLUGS)[number], locale: 'es' | 'ar' = 'es') {
    const doc = getLegalDoc(slug, locale);
    return render(
      <LegalArticle
        title={doc.title}
        body={docToPortableText(doc)}
        data={getLegalStrings(locale)}
        rtl={locale === 'ar'}
        updatedLabel='Actualizado'
        updatedDate='11 de diciembre de 2026'
      />,
    );
  }

  it('renders headings, tables and inline links from Portable Text', () => {
    renderPage('politica-de-privacidad');
    expect(screen.getByRole('heading', { level: 1, name: 'Política de privacidad' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Qué datos tratamos y para qué' })).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Política de cookies' })).toHaveAttribute(
      'href',
      '/politica-de-cookies',
    );
  });

  it('fills the company data block from lib/company.ts', () => {
    renderPage('aviso-legal');
    expect(screen.getByText(COMPANY.legalName)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: COMPANY.email })).toHaveAttribute(
      'href',
      `mailto:${COMPANY.email}`,
    );
    expect(screen.getByRole('link', { name: COMPANY.phone })).toHaveAttribute('href', COMPANY.phoneHref);
  });

  it('fills the cookie table from code', () => {
    renderPage('politica-de-cookies');
    expect(screen.getByRole('cell', { name: 'gml_consent' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: '¿Necesita consentimiento?' })).toBeInTheDocument();
  });

  it('sets right-to-left direction for Arabic', () => {
    const { container } = renderPage('aviso-legal', 'ar');
    expect(container.querySelector('article')).toHaveAttribute('dir', 'rtl');
  });
});

describe('docToPortableText', () => {
  it('turns bold and links into spans and mark definitions', () => {
    const { children, markDefs } = inlineToPt('**Email:** [a@b.es](mailto:a@b.es) y más', 'k');
    expect(children.map((c) => [c.text, c.marks])).toEqual([
      ['Email:', ['strong']],
      [' ', []],
      ['a@b.es', ['kl0']],
      [' y más', []],
    ]);
    expect(markDefs).toEqual([{ _type: 'link', _key: 'kl0', href: 'mailto:a@b.es' }]);
  });

  it('gives every block a unique key and maps automatic blocks', () => {
    for (const slug of LEGAL_SLUGS) {
      const pt = docToPortableText(getLegalDoc(slug, 'es'));
      const keys = pt.map((b) => b._key);
      expect(new Set(keys).size).toBe(keys.length);
    }
    const cookies = docToPortableText(getLegalDoc('politica-de-cookies', 'es'));
    expect(cookies).toContainEqual(expect.objectContaining({ _type: 'legalDynamic', kind: 'cookieTable' }));
  });
});
