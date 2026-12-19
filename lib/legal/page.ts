import type { Locale } from '@/i18n/routing';
import { getLegalPage } from '@/sanity/lib/fetch';
import { t } from '@/lib/utils';
import { LEGAL_UPDATED, formatLegalDate, getLegalDoc, type LegalSlug } from './index';
import { docToPortableText, type LegalPtBlock } from './portableText';

export interface LegalPageContent {
  title: string;
  description: string;
  body: LegalPtBlock[];
  /** Language the body is actually in (EN/AR fall back to ES when empty). */
  contentLocale: Locale;
  updatedDate: string;
  /** Same date as YYYY-MM-DD, to tell which text was in force. */
  version: string;
}

/**
 * Text from Sanity when the page exists there; otherwise the texts kept
 * in code (the same ones scripts/seed-legal.ts uploads), so the legal
 * pages BBVA reviews can never be empty.
 */
export async function getLegalPageContent(
  slug: LegalSlug,
  locale: Locale,
): Promise<LegalPageContent> {
  const page = await getLegalPage(slug);
  const localized = page?.body?.[locale];

  if (page?.body?.es?.length) {
    const contentLocale: Locale = localized?.length ? locale : 'es';
    return {
      title: t(page.title, contentLocale) || getLegalDoc(slug, locale).title,
      description: t(page.description, contentLocale) || getLegalDoc(slug, locale).description,
      body: page.body[contentLocale] ?? [],
      contentLocale,
      updatedDate: formatLegalDate(locale, page.updatedAt),
      version: page.updatedAt ?? LEGAL_UPDATED,
    };
  }

  const doc = getLegalDoc(slug, locale);
  return {
    title: doc.title,
    description: doc.description,
    body: docToPortableText(doc),
    contentLocale: locale,
    updatedDate: formatLegalDate(locale),
    version: LEGAL_UPDATED,
  };
}
