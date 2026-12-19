import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routing';
import { BOOKING_PATH, BOOKING_URL, CONSULTATION_PRICE } from '@/lib/booking';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { LEGAL_SLUGS, getLegalDoc } from '@/lib/legal';

const toNumber = (price: string) => Number(price.replace(/[^\d.,]/g, '').replace(',', '.'));

describe('booking config', () => {
  it('states the same price and cancellation terms in the legal texts', () => {
    const terms = JSON.stringify(getLegalDoc('terminos-y-condiciones', 'es'));
    expect(terms).toContain('100');
    expect(terms).toContain('82,64');
    expect(terms).toContain('17,36');
    expect(terms).toContain('24 horas');
    expect(terms).toContain('60 minutos');
  });

  it('points to the HubSpot page over https and to an internal path', () => {
    expect(new URL(BOOKING_URL).protocol).toBe('https:');
    expect(new URL(BOOKING_URL).search).toBe('');
    expect(BOOKING_PATH).toBe('/reservar-consulta');
  });

  it.each(routing.locales)('charges 100 € with 21%% VAT included in %s', (locale) => {
    const { base, vat, total } = CONSULTATION_PRICE[locale];
    expect(toNumber(total)).toBe(100);
    expect(toNumber(base) + toNumber(vat)).toBeCloseTo(100, 2);
    expect(toNumber(base) * 0.21).toBeCloseTo(toNumber(vat), 1);
  });

  it.each(routing.locales)('has every booking text in %s', (locale) => {
    for (const [key, value] of Object.entries(BOOKING_STRINGS[locale])) {
      for (const text of [value].flat()) expect(text.trim(), key).not.toBe('');
    }
    expect(BOOKING_STRINGS[locale].badges).toHaveLength(BOOKING_STRINGS.es.badges.length);
    expect(BOOKING_STRINGS[locale].summaryItems).toHaveLength(BOOKING_STRINGS.es.summaryItems.length);
  });

  it.each(routing.locales)('no longer names the old providers in the %s legal texts', (locale) => {
    const all = LEGAL_SLUGS.map((slug) => JSON.stringify(getLegalDoc(slug, locale))).join('');
    expect(all).not.toMatch(/redsys|calendly|90[.,]75/i);
    expect(all).toMatch(/HubSpot/);
    expect(all).toMatch(/Stripe/);
  });
});
