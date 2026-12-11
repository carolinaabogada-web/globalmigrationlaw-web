/**
 * Legal pages: the text lives in Sanity (document type `legalPage`) so
 * the firm can edit it; the code keeps two "dynamic" blocks that must
 * always match what the site really does:
 *   - companyDetails: from lib/company.ts (BBVA checks it against the
 *     merchant contract)
 *   - cookieTable: the cookies lib/consent.ts actually manages
 *
 * The texts in es.ts/en.ts/ar.ts are the seed for Sanity
 * (scripts/seed-legal.ts) and the fallback when Sanity has no document.
 *
 * Inline markup inside any string: **bold** and [label](href). An href
 * starting with "/" is an internal, locale-aware link.
 */

export const LEGAL_SLUGS = [
  'aviso-legal',
  'terminos-y-condiciones',
  'politica-de-privacidad',
  'politica-de-cookies',
] as const;

export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export const DYNAMIC_KINDS = ['companyDetails', 'cookieTable'] as const;
export type DynamicKind = (typeof DYNAMIC_KINDS)[number];

export type LegalBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'dynamic'; kind: DynamicKind };

export interface LegalDoc {
  title: string;
  description: string;
  blocks: LegalBlock[];
}

export interface LegalStrings {
  /** Label for each page in the footer. */
  links: Record<LegalSlug, string>;
  companyDetails: string[];
  cookieTable: { head: string[]; rows: string[][] };
  updated: string;
  /** Shown on EN/AR pages only. */
  translationNotice?: string;
}
