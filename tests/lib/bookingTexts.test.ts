import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routing';
import { bookingFields, getBookingTexts } from '@/lib/bookingTexts';
import { BOOKING_STRINGS } from '@/components/booking/strings';

describe('getBookingTexts', () => {
  it('prefers what is in Sanity, field by field', () => {
    const texts = getBookingTexts(
      { bookingTitle: { es: 'Editado', en: 'Edited' }, bookingIncludes: [{ es: 'Uno', en: 'One' }, { es: '' }] },
      'en',
    );
    expect(texts.title).toBe('Edited');
    expect(texts.summaryItems).toEqual(['One']);
    expect(texts.kicker).toBe(BOOKING_STRINGS.en.kicker);
    expect(texts.badges).toEqual(BOOKING_STRINGS.en.badges);
  });

  it.each(routing.locales)('shows the same in %s before and after uploading the texts', (locale) => {
    expect(getBookingTexts(bookingFields(), locale)).toEqual(getBookingTexts(null, locale));
    expect(getBookingTexts({ bookingBadges: [] }, locale)).toEqual(getBookingTexts(null, locale));
  });
});

describe('bookingFields', () => {
  it('builds the Sanity fields in the three languages with unique keys', () => {
    const fields = bookingFields();
    expect(fields.bookingTitle).toEqual({
      es: BOOKING_STRINGS.es.title,
      en: BOOKING_STRINGS.en.title,
      ar: BOOKING_STRINGS.ar.title,
    });
    expect(fields.bookingBadges[1]).toEqual({
      _key: 'badges2',
      _type: 'localeString',
      es: BOOKING_STRINGS.es.badges[1],
      en: BOOKING_STRINGS.en.badges[1],
      ar: BOOKING_STRINGS.ar.badges[1],
    });
    expect(new Set(fields.bookingIncludes.map((p) => p._key)).size).toBe(5);
  });
});
