import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '@/i18n/routing';
import { pageAlternates } from '@/lib/seo';
import { LEGAL_SLUGS, getLegalStrings, isLegalSlug } from '@/lib/legal';
import { getLegalPageContent } from '@/lib/legal/page';
import { LegalArticle } from '@/components/legal/LegalArticle';

// Only the four legal slugs exist at this level; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_SLUGS.map((legalSlug) => ({ legalSlug }));
}

type Params = Promise<{ locale: Locale; legalSlug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, legalSlug } = await params;
  if (!isLegalSlug(legalSlug)) return {};
  const content = await getLegalPageContent(legalSlug, locale);
  return {
    title: `${content.title} | Global Migration Law`,
    description: content.description,
    alternates: pageAlternates(`/${legalSlug}`, locale),
  };
}

export default async function LegalPage({ params }: { params: Params }) {
  const { locale, legalSlug } = await params;
  if (!isLegalSlug(legalSlug)) notFound();

  const content = await getLegalPageContent(legalSlug, locale);
  // Labels follow the visitor's language; the automatic blocks follow
  // the language the text is actually shown in.
  const ui = getLegalStrings(locale);
  const contentStrings = getLegalStrings(content.contentLocale);

  return (
    <LegalArticle
      title={content.title}
      body={content.body}
      data={contentStrings}
      rtl={content.contentLocale === 'ar'}
      updatedLabel={ui.updated}
      updatedDate={content.updatedDate}
      translationNotice={contentStrings.translationNotice}
    />
  );
}
