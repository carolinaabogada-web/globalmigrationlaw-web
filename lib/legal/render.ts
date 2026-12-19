import type { Locale } from '@/i18n/routing';
import { escapeHtml } from '@/lib/email';
import { localizedUrl } from '@/lib/seo';
import type { LegalPtBlock, PtTextBlock } from './portableText';

function rows(block: LegalPtBlock): string[][] {
  return block._type === 'legalTable' ? [block.head, ...block.rows.map((r) => r.cells)] : [];
}

/** Plain text of a legal page, to keep a copy of exactly what was accepted. */
export function legalToText(body: LegalPtBlock[]): string {
  return body
    .map((block) =>
      block._type === 'block'
        ? (block.listItem ? '- ' : '') + block.children.map((span) => span.text).join('')
        : rows(block)
            .map((cells) => cells.join(' | '))
            .join('\n'),
    )
    .filter(Boolean)
    .join('\n\n');
}

function inlineHtml(block: PtTextBlock, locale: Locale): string {
  return block.children
    .map((span) => {
      let html = escapeHtml(span.text);
      for (const mark of span.marks ?? []) {
        if (mark === 'strong') html = `<strong>${html}</strong>`;
        const link = block.markDefs?.find((def) => def._key === mark);
        if (link) {
          const href = link.href.startsWith('/') ? localizedUrl(link.href, locale) : link.href;
          html = `<a href="${escapeHtml(href)}">${html}</a>`;
        }
      }
      return html;
    })
    .join('');
}

/** Simple HTML of a legal page, for emails. */
export function legalToHtml(body: LegalPtBlock[], locale: Locale): string {
  return body
    .map((block) => {
      if (block._type !== 'block') {
        return rows(block)
          .map((cells) => `<p>${cells.map(escapeHtml).join(' | ')}</p>`)
          .join('');
      }
      const html = inlineHtml(block, locale);
      if (block.listItem) return `<ul><li>${html}</li></ul>`;
      if (block.style === 'h2') return `<h3>${html}</h3>`;
      if (block.style === 'blockquote') return `<blockquote>${html}</blockquote>`;
      return `<p>${html}</p>`;
    })
    .join('\n')
    .replace(/<\/ul>\n<ul>/g, '');
}
