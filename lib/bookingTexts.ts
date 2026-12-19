import { routing, type Locale } from '@/i18n/routing';
import type { HomePageData } from '@/sanity/lib/types';
import { t } from '@/lib/utils';
import { BOOKING_STRINGS, type BookingStrings } from '@/components/booking/strings';

/**
 * Booking texts that can be edited in /studio. The rest stay in code on
 * purpose: the acceptance checkboxes are legal wording, and the price has
 * to match what HubSpot charges.
 */
export type BookingTexts = Pick<
  BookingStrings,
  | 'kicker'
  | 'title'
  | 'intro'
  | 'badges'
  | 'summaryTitle'
  | 'summaryItems'
  | 'formTitle'
  | 'formIntro'
>;

type BookingFields = Pick<
  HomePageData,
  | 'bookingKicker'
  | 'bookingTitle'
  | 'bookingBody'
  | 'bookingBadges'
  | 'bookingIncludesTitle'
  | 'bookingIncludes'
  | 'bookingBeforeTitle'
  | 'bookingBeforeBody'
>;

/** Sanity wins; any field left empty there shows the text kept in code. */
export function getBookingTexts(
  home: BookingFields | null | undefined,
  locale: Locale,
): BookingTexts {
  const s = BOOKING_STRINGS[locale];
  const list = (items: BookingFields['bookingIncludes'], fallback: string[]) => {
    const texts = (items ?? []).map((item) => t(item, locale)).filter(Boolean);
    return texts.length ? texts : fallback;
  };
  return {
    kicker: t(home?.bookingKicker, locale) || s.kicker,
    title: t(home?.bookingTitle, locale) || s.title,
    intro: t(home?.bookingBody, locale) || s.intro,
    badges: list(home?.bookingBadges, s.badges),
    summaryTitle: t(home?.bookingIncludesTitle, locale) || s.summaryTitle,
    summaryItems: list(home?.bookingIncludes, s.summaryItems),
    formTitle: t(home?.bookingBeforeTitle, locale) || s.formTitle,
    formIntro: t(home?.bookingBeforeBody, locale) || s.formIntro,
  };
}

function localized(pick: (s: BookingStrings) => string) {
  return Object.fromEntries(
    routing.locales.map((locale) => [locale, pick(BOOKING_STRINGS[locale])]),
  ) as Record<Locale, string>;
}

function localizedList(key: 'badges' | 'summaryItems') {
  return BOOKING_STRINGS.es[key].map((_, i) => ({
    _key: `${key}${i + 1}`,
    _type: 'localeString',
    ...localized((s) => s[key][i]),
  }));
}

/** The texts in code as `homePage` fields, ready to upload to Sanity. */
export function bookingFields() {
  return {
    bookingKicker: localized((s) => s.kicker),
    bookingTitle: localized((s) => s.title),
    bookingBody: localized((s) => s.intro),
    bookingBadges: localizedList('badges'),
    bookingIncludesTitle: localized((s) => s.summaryTitle),
    bookingIncludes: localizedList('summaryItems'),
    bookingBeforeTitle: localized((s) => s.formTitle),
    bookingBeforeBody: localized((s) => s.formIntro),
  };
}
