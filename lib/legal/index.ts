import type { Locale } from '@/i18n/routing';
import * as es from './es';
import * as en from './en';
import * as ar from './ar';
import { LEGAL_SLUGS, type LegalDoc, type LegalSlug, type LegalStrings } from './types';

export {
  LEGAL_SLUGS,
  type LegalSlug,
  type LegalDoc,
  type LegalBlock,
  type LegalStrings,
} from './types';

/** Date of the code (fallback/seed) texts; Sanity's updatedAt wins. */
export const LEGAL_UPDATED = '2026-12-11';

const CONTENT: Record<Locale, { docs: Record<LegalSlug, LegalDoc>; strings: LegalStrings }> = {
  es,
  en,
  ar,
};

export function isLegalSlug(value: string): value is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(value);
}

export function getLegalDoc(slug: LegalSlug, locale: Locale): LegalDoc {
  return CONTENT[locale].docs[slug];
}

export function getLegalStrings(locale: Locale): LegalStrings {
  return CONTENT[locale].strings;
}

export function formatLegalDate(locale: Locale, isoDate: string = LEGAL_UPDATED): string {
  const tag = { es: 'es-ES', en: 'en-GB', ar: 'ar-u-nu-latn' }[locale];
  return new Intl.DateTimeFormat(tag, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Madrid',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}
