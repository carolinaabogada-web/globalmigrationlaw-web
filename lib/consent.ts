/**
 * Cookie consent (LSSI art. 22.2 / AEPD guide). Analytics and advertising
 * scripts are not even requested until the visitor opts in to their
 * category; the choice is kept in a first-party cookie for 12 months.
 */

export type ConsentCategory = 'analytics' | 'marketing';

export interface Consent {
  analytics: boolean;
  marketing: boolean;
  /** Bump CONSENT_VERSION when categories or vendors change to ask again. */
  version: number;
  /** ISO date of the choice, kept as proof of consent. */
  date: string;
}

export const CONSENT_COOKIE = 'gml_consent';
export const CONSENT_VERSION = 1;
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export const CONSENT_CHANGE_EVENT = 'gml:consent-change';
export const OPEN_SETTINGS_EVENT = 'gml:open-cookie-settings';

/** Cookies set by the opt-in vendors, removed when consent is withdrawn. */
const VENDOR_COOKIES: Record<ConsentCategory, (string | RegExp)[]> = {
  analytics: [/^_ga(_.*)?$/, '_gid', '_gat'],
  marketing: ['_fbp', '_fbc', 'li_sugr', 'li_fat_id', '_gcl_au'],
};

export function parseConsent(raw: string | undefined | null): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw));
    if (
      typeof value?.analytics !== 'boolean' ||
      typeof value?.marketing !== 'boolean' ||
      value?.version !== CONSENT_VERSION
    ) {
      return null;
    }
    return value as Consent;
  } catch {
    return null;
  }
}

function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  return document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export function getConsent(): Consent | null {
  return parseConsent(readCookie(CONSENT_COOKIE));
}

export function hasConsent(category: ConsentCategory): boolean {
  return getConsent()?.[category] === true;
}

function deleteCookie(name: string) {
  const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  document.cookie = `${name}=; ${expired}`;
  // Analytics cookies are usually set on the registrable domain
  // (".globalmigrationlaw.es"), so clear that variant too.
  const parts = window.location.hostname.split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join('.');
    document.cookie = `${name}=; ${expired}; domain=.${domain}`;
  }
}

function clearVendorCookies(category: ConsentCategory) {
  const names = document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter(Boolean);
  for (const name of names) {
    const matches = VENDOR_COOKIES[category].some((p) =>
      typeof p === 'string' ? p === name : p.test(name),
    );
    if (matches) deleteCookie(name);
  }
}

/**
 * Saves the choice and notifies listeners. Returns true when a category
 * that had been granted was withdrawn: its scripts are already running,
 * so the caller should reload the page to stop them.
 */
export function saveConsent(choice: {
  analytics: boolean;
  marketing: boolean;
}): boolean {
  const previous = getConsent();
  const consent: Consent = {
    ...choice,
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
  };
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(
    JSON.stringify(consent),
  )}; max-age=${MAX_AGE_SECONDS}; path=/; SameSite=Lax${secure}`;

  let withdrawn = false;
  for (const category of ['analytics', 'marketing'] as const) {
    if (!choice[category]) {
      clearVendorCookies(category);
      if (previous?.[category]) withdrawn = true;
    }
  }

  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: consent }));
  return withdrawn;
}

/**
 * Removes cookies of categories the visitor has not accepted. Run on
 * every page load: a vendor script still running when consent was
 * withdrawn can rewrite its cookie just before the page reloads.
 */
export function clearRejectedCookies() {
  const consent = getConsent();
  for (const category of ['analytics', 'marketing'] as const) {
    if (!consent?.[category]) clearVendorCookies(category);
  }
}

/** Reopens the cookie settings panel (used by the footer link). */
export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
}
