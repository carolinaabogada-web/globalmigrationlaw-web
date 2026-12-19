'use client';

import { useRef, useState } from 'react';
import type { Locale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';
import { BOOKING_URL } from '@/lib/booking';
import { checkboxText } from '@/lib/checkboxText';
import { InlineText } from '@/components/legal/InlineText';
import { BOOKING_STRINGS } from './strings';

const CHECKBOX = 'mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent-soft';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LABEL = 'flex cursor-pointer items-start gap-3 text-[14.5px] leading-[1.55] text-[#EDEFF4]';

/**
 * Acceptance form on the navy card. The email and both acceptances are
 * required before leaving for HubSpot, which can't collect them itself.
 * Submitting opens HubSpot and, at the same time, records the acceptance;
 * if that fails the client still gets to the calendar.
 *
 * It's a GET form: only the email has a `name`, so HubSpot receives it
 * (?email=) and fills it in, while the checkboxes stay out of the URL.
 */
export function BookingForm({ locale }: { locale: Locale }) {
  const s = BOOKING_STRINGS[locale];
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptWithdrawal, setAcceptWithdrawal] = useState(false);
  const [email, setEmail] = useState('');
  const recorded = useRef('');
  const ready = acceptTerms && acceptWithdrawal && EMAIL.test(email.trim());

  function recordAcceptance() {
    // Going back and forth to the calendar shouldn't send the emails again.
    const address = email.trim();
    if (recorded.current === address) return;
    recorded.current = address;

    // keepalive: the request survives if the browser leaves the page.
    fetch('/api/booking-acceptance', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: address,
        locale,
        acceptedAt: new Date().toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        page: window.location.origin + window.location.pathname,
        accepted: {
          terms: checkboxText(s.acceptTerms),
          withdrawal: checkboxText(s.acceptWithdrawal),
        },
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
      })
      .catch((error) => {
        recorded.current = '';
        console.error('Booking acceptance not recorded', error);
      });
  }

  return (
    <form
      action={BOOKING_URL}
      method='get'
      target='_blank'
      rel='noopener'
      onSubmit={() => {
        recordAcceptance();
        trackEvent('reserva_iniciada', { idioma: locale });
      }}
    >
      <div className='mb-4 flex flex-col gap-2'>
        <label htmlFor='reservar-email' className='text-sm font-semibold text-[#EDEFF4]'>
          {s.emailLabel}
        </label>
        <input
          id='reservar-email'
          type='email'
          name='email'
          required
          maxLength={254}
          autoComplete='email'
          dir='ltr'
          placeholder={s.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby='reservar-email-nota'
          className='w-full rounded-[10px] border border-white/30 bg-card-bg px-3.5 py-3 text-base text-ink placeholder:text-ink-soft rtl:text-right'
        />
        <p id='reservar-email-nota' className='text-[12.5px] leading-normal text-[#C9CFDB]'>
          {s.emailNote}
        </p>
      </div>

      <div className='mb-6 flex flex-col gap-4 rounded-[14px] border border-white/15 bg-white/[0.07] p-5'>
        <label className={LABEL}>
          <input
            type='checkbox'
            required
            autoComplete='off'
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className={CHECKBOX}
          />
          <span>
            <InlineText
              text={s.acceptTerms}
              linkClassName='text-[#E4CE97] underline underline-offset-2 hover:text-white'
            />
          </span>
        </label>
        <label className={LABEL}>
          <input
            type='checkbox'
            required
            autoComplete='off'
            checked={acceptWithdrawal}
            onChange={(e) => setAcceptWithdrawal(e.target.checked)}
            className={CHECKBOX}
          />
          <span>{s.acceptWithdrawal}</span>
        </label>
      </div>

      <button
        type='submit'
        disabled={!ready}
        aria-describedby={ready ? undefined : 'reservar-aviso'}
        className='flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full border border-transparent bg-cta px-6 py-4 text-base font-bold text-[#1C1A12] shadow-[0_12px_26px_rgba(0,0,0,0.3)] transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:border-dashed disabled:border-white/35 disabled:bg-white/10 disabled:text-[#C9CFDB] disabled:shadow-none motion-safe:enabled:hover:-translate-y-0.5'
      >
        {s.submit}
        {ready ? (
          <span aria-hidden className='rtl:-scale-x-100'>
            →
          </span>
        ) : null}
      </button>
      {ready ? null : (
        <p id='reservar-aviso' className='mt-2.5 text-center text-[13px] text-[#C9CFDB]'>
          {s.hint}
        </p>
      )}
      <p className='mt-[22px] text-[13px] leading-[1.55] text-[#B9C0CE]'>
        <span aria-hidden>🔒 </span>
        {s.secureNote}
      </p>
    </form>
  );
}
