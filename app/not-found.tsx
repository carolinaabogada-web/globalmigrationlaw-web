import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundContent } from '@/components/notFound/NotFoundContent';
import { NOT_FOUND_STRINGS } from '@/components/notFound/strings';

/**
 * The site's 404. It lives at the app root, not under [locale]: every
 * unmatched URL (after the next-intl middleware adds the locale) ends up
 * here and Next.js answers with a real 404 status + noindex. Under
 * [locale] the loading boundary would start streaming first and the
 * response would go out as 200. The language comes from the request
 * locale the middleware resolved, and SiteShell adds the usual header
 * and footer.
 */
async function resolveLocale(): Promise<Locale> {
  const requested = await getLocale();
  return routing.locales.includes(requested as Locale) ? (requested as Locale) : routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  return { title: `${NOT_FOUND_STRINGS[locale].title} | Global Migration Law` };
}

export default async function NotFound() {
  const locale = await resolveLocale();
  return (
    <SiteShell locale={locale}>
      <NotFoundContent locale={locale} />
    </SiteShell>
  );
}
