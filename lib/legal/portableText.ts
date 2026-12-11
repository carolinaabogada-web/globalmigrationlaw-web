import type { LegalBlock, LegalDoc, DynamicKind } from './types';

/**
 * Minimal Portable Text shapes used by the `legalPage` schema. Kept
 * local (instead of importing Sanity types) so this module also runs in
 * scripts/seed-legal.ts and in tests.
 */
export interface PtSpan {
  _type: 'span';
  _key: string;
  text: string;
  marks: string[];
}

export interface PtLinkDef {
  _type: 'link';
  _key: string;
  href: string;
}

export interface PtTextBlock {
  _type: 'block';
  _key: string;
  style: 'normal' | 'h2' | 'blockquote';
  listItem?: 'bullet';
  level?: number;
  markDefs: PtLinkDef[];
  children: PtSpan[];
}

export interface PtLegalTable {
  _type: 'legalTable';
  _key: string;
  head: string[];
  rows: { _type: 'legalTableRow'; _key: string; cells: string[] }[];
}

export interface PtLegalDynamic {
  _type: 'legalDynamic';
  _key: string;
  kind: DynamicKind;
}

export type LegalPtBlock = PtTextBlock | PtLegalTable | PtLegalDynamic;

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Turns the **bold** / [label](href) markup into spans and link marks. */
export function inlineToPt(
  text: string,
  key: string,
): Pick<PtTextBlock, 'children' | 'markDefs'> {
  const children: PtSpan[] = [];
  const markDefs: PtLinkDef[] = [];
  let last = 0;
  const span = (t: string, marks: string[] = []) =>
    children.push({ _type: 'span', _key: `${key}s${children.length}`, text: t, marks });

  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) span(text.slice(last, index));
    const [, bold, label, href] = match;
    if (bold !== undefined) {
      span(bold, ['strong']);
    } else {
      const linkKey = `${key}l${markDefs.length}`;
      markDefs.push({ _type: 'link', _key: linkKey, href });
      span(label, [linkKey]);
    }
    last = index + match[0].length;
  }
  if (last < text.length || children.length === 0) span(text.slice(last));
  return { children, markDefs };
}

function textBlock(
  text: string,
  key: string,
  style: PtTextBlock['style'] = 'normal',
  list = false,
): PtTextBlock {
  return {
    _type: 'block',
    _key: key,
    style,
    ...(list ? { listItem: 'bullet' as const, level: 1 } : {}),
    ...inlineToPt(text, key),
  };
}

function blockToPt(block: LegalBlock, i: number): LegalPtBlock[] {
  const key = `b${i}`;
  switch (block.type) {
    case 'h2':
      return [textBlock(block.text, key, 'h2')];
    case 'p':
      return [textBlock(block.text, key)];
    case 'quote':
      return [textBlock(block.text, key, 'blockquote')];
    case 'ul':
      return block.items.map((item, j) => textBlock(item, `${key}i${j}`, 'normal', true));
    case 'table':
      return [
        {
          _type: 'legalTable',
          _key: key,
          head: block.head,
          rows: block.rows.map((cells, r) => ({
            _type: 'legalTableRow',
            _key: `${key}r${r}`,
            cells,
          })),
        },
      ];
    case 'dynamic':
      return [{ _type: 'legalDynamic', _key: key, kind: block.kind }];
  }
}

/** Converts a code-defined legal text into the Portable Text stored in Sanity. */
export function docToPortableText(doc: LegalDoc): LegalPtBlock[] {
  return doc.blocks.flatMap(blockToPt);
}
