import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import {
  acceptedTexts,
  firmEmail,
  priceText,
  saveAcceptance,
  tooManyAcceptances,
  type BookingAcceptance,
} from '@/lib/bookingAcceptance';
import { clientEmail } from '@/lib/bookingClientEmail';
import { COMPANY } from '@/lib/company';
import { getNotificationEmail, getSenderEmail } from '@/lib/email';
import { getLegalPageContent } from '@/lib/legal/page';
import { legalToHtml, legalToText } from '@/lib/legal/render';
import { getResendClient } from '@/lib/resend';
import { bookingAcceptanceSchema } from '@/lib/validations/bookingAcceptance';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { urlForImage } from '@/sanity/lib/image';

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status });

function isSameOrigin(request: Request) {
  try {
    return new URL(request.headers.get('origin') ?? '').host === request.headers.get('host');
  } catch {
    return false;
  }
}

async function send(message: { to: string; replyTo: string; subject: string; html: string }) {
  const { error } = await getResendClient().emails.send({ from: getSenderEmail(), ...message });
  if (error) throw new Error(error.message);
}

/**
 * Keeps proof of what the client accepted before leaving for HubSpot: a
 * private record in Sanity, a notice for the firm and a copy for the
 * client. Each one is independent, so one failing doesn't stop the rest.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail('forbidden', 403);

  const parsed = bookingAcceptanceSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail('validation_error', 422);
  const { email, locale, acceptedAt, timeZone, page, accepted } = parsed.data;

  // Only our own wording is recorded and emailed, never text made up by the caller.
  const texts = acceptedTexts(locale);
  if (accepted.terms !== texts.terms || accepted.withdrawal !== texts.withdrawal) {
    console.error('[booking-acceptance] texts do not match the current version');
    return fail('texts_changed', 409);
  }

  const ip =
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'desconocida';

  try {
    if (await tooManyAcceptances({ email, ip })) return fail('too_many_requests', 429);
  } catch (error) {
    console.error('[booking-acceptance] rate check failed', error);
  }

  const [terms, privacy, notificationEmail, settings] = await Promise.all([
    getLegalPageContent('terminos-y-condiciones', locale),
    getLegalPageContent('politica-de-privacidad', locale),
    getNotificationEmail(),
    getSiteSettings().catch(() => null),
  ]);

  const record: BookingAcceptance = {
    _id: `acceptance.${randomUUID()}`,
    _type: 'bookingAcceptance',
    email,
    locale,
    acceptedAt: new Date().toISOString(),
    ip,
    userAgent: (request.headers.get('user-agent') ?? '').slice(0, 500),
    page,
    browserTime: acceptedAt,
    browserTimeZone: timeZone,
    acceptedTerms: texts.terms,
    acceptedWithdrawal: texts.withdrawal,
    price: priceText(locale),
    termsVersion: terms.version,
    privacyVersion: privacy.version,
    termsText: legalToText(terms.body),
  };

  let saved = true;
  try {
    await saveAcceptance(record);
  } catch (error) {
    saved = false;
    console.error('[booking-acceptance] record not saved', error);
  }

  // Opaque background: the logo is navy and would vanish in a dark-mode inbox.
  const logoUrl = urlForImage(settings?.logoFooter)?.width(440).bg('fbfaf8').format('jpg').url();

  const [firm, client] = await Promise.allSettled([
    send({ to: notificationEmail, replyTo: email, ...firmEmail(record, saved) }),
    send({
      to: email,
      replyTo: COMPANY.email,
      ...clientEmail(record, legalToHtml(terms.body, terms.contentLocale), logoUrl),
    }),
  ]);
  if (firm.status === 'rejected') console.error('[booking-acceptance] firm email failed', firm.reason);
  if (client.status === 'rejected') console.error('[booking-acceptance] client email failed', client.reason);

  const result = {
    saved,
    firmEmail: firm.status === 'fulfilled',
    clientEmail: client.status === 'fulfilled',
  };
  // Without a record or a notice the firm has no proof at all.
  const ok = result.saved || result.firmEmail;
  return NextResponse.json({ ok, ...result }, { status: ok ? 200 : 500 });
}
