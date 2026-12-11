import type { Metadata } from 'next';
import type { Locale } from '@/i18n/routing';
import { pageAlternates } from '@/lib/seo';
import { getLegalStrings } from '@/lib/legal';
import type { LegalSlug } from '@/lib/legal/types';
import { getLegalPageContent } from '@/lib/legal/page';
import { LegalArticle } from '@/components/legal/LegalArticle';

type Params = Promise<{ locale: Locale }>;

/**
 * Builds the metadata + page for one legal slug. Each legal page has its
 * own fixed route folder (app/[locale]/aviso-legal, …) instead of a
 * [legalSlug] catch-all: a catch-all at this level swallowed every
 * unknown one-segment URL and, behind the [locale] loading boundary,
 * answered them with a 200 "soft 404" instead of a real 404.
 */
export function legalRoute(slug: LegalSlug) {
  async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { locale } = await params;
    const content = await getLegalPageContent(slug, locale);
    return {
      title: `${content.title} | Global Migration Law`,
      description: content.description,
      alternates: pageAlternates(`/${slug}`, locale),
    };
  }

  async function LegalPage({ params }: { params: Params }) {
    const { locale } = await params;
    const content = await getLegalPageContent(slug, locale);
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

  return { generateMetadata, LegalPage };
}
