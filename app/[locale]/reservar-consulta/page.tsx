import type { Metadata } from 'next';
import type { Locale } from '@/i18n/routing';
import { getHomePage } from '@/sanity/lib/fetch';
import { pageAlternates } from '@/lib/seo';
import { BOOKING_PATH } from '@/lib/booking';
import { getBookingTexts } from '@/lib/bookingTexts';
import { BookingSection } from '@/components/sections/BookingSection';
import { BOOKING_STRINGS } from '@/components/booking/strings';

type Params = Promise<{ locale: Locale }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = BOOKING_STRINGS[locale];
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: pageAlternates(BOOKING_PATH, locale),
  };
}

/** Same block as on the home page, on its own URL to share and to link from the other pages. */
export default async function BookingPage({ params }: { params: Params }) {
  const { locale } = await params;
  const home = await getHomePage();
  return <BookingSection as='h1' locale={locale} texts={getBookingTexts(home, locale)} />;
}
