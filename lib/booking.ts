import type { Locale } from '@/i18n/routing';

/** HubSpot scheduling page: the client picks a time there and pays through Stripe. */
export const BOOKING_URL = 'https://meetings-eu1.hubspot.com/carolina-diaz-c';

export const BOOKING_PATH = '/reservar-consulta';

/**
 * Price shown on the site. The amount actually charged is set in the
 * HubSpot payment link, so change both together (and the legal terms).
 */
export const CONSULTATION_PRICE: Record<Locale, { base: string; vat: string; total: string }> = {
  es: { base: '82,64 €', vat: '17,36 €', total: '100,00 €' },
  en: { base: '€82.64', vat: '€17.36', total: '€100.00' },
  ar: { base: '82,64 €', vat: '17,36 €', total: '100,00 €' },
};
