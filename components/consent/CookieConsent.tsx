'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import {
  CONSENT_CHANGE_EVENT,
  OPEN_SETTINGS_EVENT,
  clearRejectedCookies,
  getConsent,
  saveConsent,
  type Consent,
} from '@/lib/consent';
import { cn } from '@/lib/utils';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { GoogleTagManagerScript } from '@/components/analytics/GoogleTagManager';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import { LinkedInInsightTag } from '@/components/analytics/LinkedInInsightTag';
import { CONSENT_STRINGS } from './strings';

// Accept and Reject share one style on purpose: the AEPD requires
// rejecting to be as easy and as visible as accepting.
const CHOICE_BUTTON =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-2.5 text-[14px] font-bold text-bg transition-colors hover:bg-primary-dark';
const SECONDARY_BUTTON =
  'inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-6 py-2.5 text-[14px] font-bold text-primary transition-colors hover:bg-primary/5';

function Toggle({
  id,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <input
      id={id}
      type='checkbox'
      role='switch'
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.checked)}
      className='peer h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-border transition-colors before:block before:h-5 before:w-5 before:translate-x-0.5 before:translate-y-0.5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-primary checked:before:translate-x-[22px] disabled:cursor-not-allowed disabled:opacity-60 rtl:before:-translate-x-0.5 rtl:checked:before:-translate-x-[22px]'
    />
  );
}

export function CookieConsent() {
  const locale = useLocale() as Locale;
  const s = CONSENT_STRINGS[locale];
  const rtl = locale === 'ar';

  // undefined = not read yet (server render / before hydration),
  // null = no valid choice stored, so the banner shows.
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openSettings = useCallback(() => {
    const current = getConsent();
    setDraft({
      analytics: current?.analytics ?? false,
      marketing: current?.marketing ?? false,
    });
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    clearRejectedCookies();
    setConsent(getConsent());
    const onChange = () => setConsent(getConsent());
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
    };
  }, [openSettings]);

  function choose(choice: { analytics: boolean; marketing: boolean }) {
    const withdrawn = saveConsent(choice);
    dialogRef.current?.close();
    // Scripts that already ran can't be unloaded; a reload stops them.
    if (withdrawn) window.location.reload();
  }

  const showBanner = consent === null;

  return (
    <>
      {consent?.analytics ? (
        <>
          <GoogleAnalytics />
          <GoogleTagManagerScript />
        </>
      ) : null}
      {consent?.marketing ? (
        <>
          <MetaPixel />
          <LinkedInInsightTag />
        </>
      ) : null}

      {showBanner ? (
        <section
          role='region'
          aria-label={s.bannerLabel}
          dir={rtl ? 'rtl' : 'ltr'}
          className='fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-3xl animate-pop-in rounded-2xl border border-border bg-card-bg p-5 shadow-[0_18px_50px_rgba(20,28,50,0.25)] md:bottom-5 md:p-6'
        >
          <p className='mb-4 text-[13px] leading-relaxed text-ink-muted md:text-[14px]'>
            {s.bannerText}{' '}
            <Link
              href='/politica-de-cookies'
              className='font-semibold text-primary underline underline-offset-2 hover:text-accent'
            >
              {s.policyLink}
            </Link>
          </p>
          {/* Mobile: Reject | Accept side by side, Settings below. */}
          <div className='grid grid-cols-2 gap-2 sm:flex sm:justify-end sm:gap-2.5'>
            <button
              type='button'
              className={cn(SECONDARY_BUTTON, 'order-last col-span-2 sm:order-none')}
              onClick={openSettings}
            >
              {s.configure}
            </button>
            <button
              type='button'
              className={CHOICE_BUTTON}
              onClick={() => choose({ analytics: false, marketing: false })}
            >
              {s.reject}
            </button>
            <button
              type='button'
              className={CHOICE_BUTTON}
              onClick={() => choose({ analytics: true, marketing: true })}
            >
              {s.accept}
            </button>
          </div>
        </section>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-labelledby='cookie-settings-title'
        dir={rtl ? 'rtl' : 'ltr'}
        className='w-[calc(100%-1.5rem)] max-w-lg rounded-2xl border-t-4 border-accent bg-card-bg p-0 text-ink backdrop:bg-[rgba(20,28,50,0.55)]'
      >
        <div className='p-6 md:p-8'>
          <div className='mb-3 flex items-start justify-between gap-4'>
            <h2 id='cookie-settings-title' className='font-serif text-2xl text-primary'>
              {s.settingsTitle}
            </h2>
            <button
              type='button'
              aria-label={s.close}
              onClick={() => dialogRef.current?.close()}
              className='text-2xl leading-none text-ink-soft hover:text-ink'
            >
              ×
            </button>
          </div>
          <p className='mb-5 text-[14px] leading-relaxed text-ink-muted'>{s.settingsIntro}</p>

          <ul className='mb-6 divide-y divide-border rounded-xl border border-border'>
            {(
              [
                { key: 'technical', title: s.technicalTitle, text: s.technicalText },
                { key: 'analytics', title: s.analyticsTitle, text: s.analyticsText },
                { key: 'marketing', title: s.marketingTitle, text: s.marketingText },
              ] as const
            ).map((row) => (
              <li key={row.key} className='flex items-start justify-between gap-4 p-4'>
                <label htmlFor={`consent-${row.key}`} className='cursor-pointer'>
                  <span className='block text-[15px] font-semibold text-primary'>
                    {row.title}
                  </span>
                  <span className='block text-[13.5px] leading-relaxed text-ink-muted'>
                    {row.text}
                  </span>
                  {row.key === 'technical' ? (
                    <span className='mt-1 block text-[12.5px] font-semibold text-accent'>
                      {s.alwaysOn}
                    </span>
                  ) : null}
                </label>
                {row.key === 'technical' ? (
                  <Toggle id='consent-technical' checked disabled />
                ) : (
                  <Toggle
                    id={`consent-${row.key}`}
                    checked={draft[row.key]}
                    onChange={(value) => setDraft((d) => ({ ...d, [row.key]: value }))}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className={cn('flex flex-col gap-2.5 sm:flex-row sm:justify-end')}>
            <button
              type='button'
              className={SECONDARY_BUTTON}
              onClick={() => choose(draft)}
            >
              {s.save}
            </button>
            <button
              type='button'
              className={CHOICE_BUTTON}
              onClick={() => choose({ analytics: false, marketing: false })}
            >
              {s.rejectAll}
            </button>
            <button
              type='button'
              className={CHOICE_BUTTON}
              onClick={() => choose({ analytics: true, marketing: true })}
            >
              {s.acceptAll}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Footer link that reopens the settings panel. */
export function CookieSettingsLink({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type='button'
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT))}
    >
      {label}
    </button>
  );
}
