import { describe, expect, it } from 'vitest';
import { checkboxText } from '@/lib/checkboxText';
import { docToPortableText } from '@/lib/legal/portableText';
import { legalToHtml, legalToText } from '@/lib/legal/render';
import { SITE_URL } from '@/lib/seo';

const body = docToPortableText({
  title: '',
  description: '',
  blocks: [
    { type: 'h2', text: 'Título' },
    { type: 'p', text: 'Un **dato** & [enlace](/aviso-legal)' },
    { type: 'ul', items: ['Uno', 'Dos'] },
    { type: 'quote', text: 'Cita' },
    { type: 'table', head: ['A', 'B'], rows: [['1', '<2>']] },
    { type: 'dynamic', kind: 'cookieTable' },
  ],
});

describe('legal text for records and emails', () => {
  it('as plain text', () => {
    expect(legalToText(body)).toBe('Título\n\nUn dato & enlace\n\n- Uno\n\n- Dos\n\nCita\n\nA | B\n1 | <2>');
  });

  it('as escaped HTML with absolute links and a single list', () => {
    const html = legalToHtml(body, 'en');
    expect(html).toContain('<h3>Título</h3>');
    expect(html).toContain(`<strong>dato</strong> &amp; <a href="${SITE_URL}/en/aviso-legal">enlace</a>`);
    expect(html).toContain('<ul><li>Uno</li><li>Dos</li></ul>');
    expect(html).toContain('<blockquote>Cita</blockquote>');
    expect(html).toContain('1 | &lt;2&gt;');
  });

  it('reads a checkbox text without the link markup', () => {
    expect(checkboxText('Acepto los [Términos](/t) y la [Política](/p).')).toBe('Acepto los Términos y la Política.');
  });
});
