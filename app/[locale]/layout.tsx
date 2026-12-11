import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { urlForImage } from '@/sanity/lib/image';
import { SiteShell } from '@/components/layout/SiteShell';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const icon = urlForImage(settings?.favicon || settings?.logoIcon);
  if (!icon) return {};

  return {
    icons: {
      icon: [
        { url: icon.width(32).height(32).format('png').url(), sizes: '32x32', type: 'image/png' },
        { url: icon.width(192).height(192).format('png').url(), sizes: '192x192', type: 'image/png' },
      ],
      apple: { url: icon.width(180).height(180).format('png').url(), sizes: '180x180' },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!routing.locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;

  return <SiteShell locale={locale}>{children}</SiteShell>;
}
