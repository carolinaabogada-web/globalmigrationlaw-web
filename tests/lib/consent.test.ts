import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_COOKIE,
  CONSENT_VERSION,
  clearRejectedCookies,
  getConsent,
  hasConsent,
  parseConsent,
  saveConsent,
} from '@/lib/consent';

function clearCookies() {
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

describe('consent', () => {
  afterEach(clearCookies);

  it('has no consent until the visitor chooses', () => {
    expect(getConsent()).toBeNull();
    expect(hasConsent('analytics')).toBe(false);
    expect(hasConsent('marketing')).toBe(false);
  });

  it('stores each category separately in a first-party cookie', () => {
    saveConsent({ analytics: true, marketing: false });
    expect(document.cookie).toContain(`${CONSENT_COOKIE}=`);
    expect(hasConsent('analytics')).toBe(true);
    expect(hasConsent('marketing')).toBe(false);
    expect(getConsent()?.version).toBe(CONSENT_VERSION);
  });

  it('notifies listeners when the choice changes', () => {
    const listener = vi.fn();
    window.addEventListener(CONSENT_CHANGE_EVENT, listener);
    saveConsent({ analytics: false, marketing: false });
    window.removeEventListener(CONSENT_CHANGE_EVENT, listener);
    expect(listener).toHaveBeenCalledOnce();
  });

  it('reports a withdrawal and removes that vendor’s cookies', () => {
    saveConsent({ analytics: true, marketing: true });
    document.cookie = '_ga=GA1.1.123; path=/';
    document.cookie = '_ga_ABC=GS1.1; path=/';
    document.cookie = '_fbp=fb.1.2; path=/';

    expect(saveConsent({ analytics: false, marketing: true })).toBe(true);
    expect(document.cookie).not.toContain('_ga=');
    expect(document.cookie).not.toContain('_ga_ABC=');
    expect(document.cookie).toContain('_fbp=');
  });

  it('clears leftover cookies of rejected categories on load', () => {
    saveConsent({ analytics: false, marketing: true });
    document.cookie = '_ga_ABC=GS1.1; path=/';
    document.cookie = '_fbp=fb.1.2; path=/';
    clearRejectedCookies();
    expect(document.cookie).not.toContain('_ga_ABC=');
    expect(document.cookie).toContain('_fbp=');
  });

  it('does not report a withdrawal on a first rejection', () => {
    expect(saveConsent({ analytics: false, marketing: false })).toBe(false);
  });

  it('ignores malformed or outdated stored values', () => {
    expect(parseConsent('not-json')).toBeNull();
    expect(parseConsent(encodeURIComponent(JSON.stringify({ analytics: true })))).toBeNull();
    expect(
      parseConsent(
        encodeURIComponent(
          JSON.stringify({ analytics: true, marketing: true, version: CONSENT_VERSION + 1 }),
        ),
      ),
    ).toBeNull();
  });
});
