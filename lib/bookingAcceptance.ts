import type { Locale } from '@/i18n/routing';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { CONSULTATION_PRICE } from '@/lib/booking';
import { checkboxText } from '@/lib/checkboxText';
import { COMPANY } from '@/lib/company';
import { escapeHtml } from '@/lib/email';
import { getWriteClient } from '@/sanity/lib/writeClient';

export function acceptedTexts(locale: Locale) {
  const s = BOOKING_STRINGS[locale];
  return { terms: checkboxText(s.acceptTerms), withdrawal: checkboxText(s.acceptWithdrawal) };
}

export interface BookingAcceptance {
  /** Has a dot on purpose: Sanity never serves such IDs without a token. */
  _id: `acceptance.${string}`;
  _type: 'bookingAcceptance';
  email: string;
  locale: Locale;
  /** Server clock (UTC). */
  acceptedAt: string;
  ip: string;
  userAgent: string;
  page: string;
  browserTime: string;
  browserTimeZone: string;
  acceptedTerms: string;
  acceptedWithdrawal: string;
  price: string;
  /** Date (YYYY-MM-DD) of each legal text at that moment. */
  termsVersion: string;
  privacyVersion: string;
  termsText: string;
}

const HOUR = 60 * 60 * 1000;

/** The endpoint emails whatever address it is given, so repeated requests are cut off. */
export async function tooManyAcceptances({ email, ip }: { email: string; ip: string }) {
  const { byEmail, byIp } = await getWriteClient().fetch<{ byEmail: number; byIp: number }>(
    `{
      "byEmail": count(*[_type == "bookingAcceptance" && acceptedAt > $since && email == $email]),
      "byIp": count(*[_type == "bookingAcceptance" && acceptedAt > $since && ip == $ip])
    }`,
    { email, ip, since: new Date(Date.now() - HOUR).toISOString() },
    { cache: 'no-store' },
  );
  return byEmail >= 5 || byIp >= 10;
}

export function saveAcceptance(record: BookingAcceptance) {
  return getWriteClient().create(record);
}

const LOCALE_TAG: Record<Locale, string> = { es: 'es-ES', en: 'en-GB', ar: 'ar-u-nu-latn' };

export function formatAcceptanceDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(LOCALE_TAG[locale], {
    dateStyle: 'long',
    timeStyle: 'medium',
    timeZone: 'Europe/Madrid',
  }).format(new Date(iso));
}

const WRAPPER = 'font-family: Arial, sans-serif; font-size: 15px; line-height: 1.5; color: #2B2E33;';

const row = (label: string, value: string) =>
  `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`;

/** Notice for the firm, always in Spanish; the accepted texts stay in the client's language. */
export function firmEmail(r: BookingAcceptance, saved: boolean) {
  return {
    subject: `Condiciones aceptadas por ${r.email}`,
    html: `
    <div style="${WRAPPER}">
      <p>Un cliente ha aceptado las condiciones y ha pasado a la agenda. <strong>Todavía no es una reserva:</strong> falta que elija hora y pague en HubSpot.</p>
      ${row('Email', r.email)}
      ${row('Fecha y hora (Madrid)', formatAcceptanceDate(r.acceptedAt, 'es'))}
      ${row('Fecha y hora (UTC)', r.acceptedAt)}
      ${row('Casilla 1', r.acceptedTerms)}
      ${row('Casilla 2', r.acceptedWithdrawal)}
      ${row('Precio mostrado', r.price)}
      ${row('Versión de los términos', r.termsVersion)}
      ${row('Versión de la política de privacidad', r.privacyVersion)}
      ${row('Idioma', r.locale)}
      ${row('Página', r.page)}
      ${row('IP', r.ip)}
      ${row('Navegador', r.userAgent)}
      ${row('Registro', r._id)}
      ${saved ? '' : '<p><strong>Atención:</strong> no se pudo guardar el registro en Sanity. Conserva este correo: es la única prueba.</p>'}
    </div>`,
  };
}

const CLIENT_EMAIL: Record<
  Locale,
  {
    subject: string;
    intro: string;
    notBooking: string;
    date: string;
    service: string;
    serviceValue: string;
    price: string;
    accepted: string;
    terms: string;
    reference: string;
    contact: string;
  }
> = {
  es: {
    subject: 'Copia de las condiciones que has aceptado | Global Migration Law',
    intro: 'Esta es la copia de las condiciones que has aceptado para tu consulta. Guárdala.',
    notBooking:
      'Este correo no confirma la cita: la confirmación te llegará cuando elijas la hora y pagues en la agenda.',
    date: 'Fecha y hora (Madrid)',
    service: 'Servicio',
    serviceValue: 'Consulta jurídica de 30 minutos por videollamada',
    price: 'Precio',
    accepted: 'Has aceptado',
    terms: 'Términos y condiciones aceptados',
    reference: 'Referencia',
    contact: 'Si no has sido tú o tienes alguna duda, escríbenos a',
  },
  en: {
    subject: 'Copy of the conditions you accepted | Global Migration Law',
    intro: 'This is a copy of the conditions you accepted for your consultation. Please keep it.',
    notBooking:
      'This email does not confirm the appointment: you will receive the confirmation once you choose a time and pay in the calendar.',
    date: 'Date and time (Madrid)',
    service: 'Service',
    serviceValue: '30-minute legal consultation by video call',
    price: 'Price',
    accepted: 'You accepted',
    terms: 'Terms and conditions accepted',
    reference: 'Reference',
    contact: 'If this wasn’t you or you have any questions, write to us at',
  },
  ar: {
    subject: 'نسخة من الشروط التي قبلتها | Global Migration Law',
    intro: 'هذه نسخة من الشروط التي قبلتها من أجل استشارتك. يُرجى الاحتفاظ بها.',
    notBooking: 'هذه الرسالة لا تؤكد الموعد: ستتلقى التأكيد بعد اختيار الساعة والدفع في جدول المواعيد.',
    date: 'التاريخ والساعة (مدريد)',
    service: 'الخدمة',
    serviceValue: 'استشارة قانونية لمدة 30 دقيقة عبر مكالمة فيديو',
    price: 'السعر',
    accepted: 'لقد قبلت',
    terms: 'الشروط والأحكام المقبولة',
    reference: 'المرجع',
    contact: 'إذا لم تكن أنت من قام بذلك أو كان لديك أي سؤال، راسلنا على',
  },
};

/** Copy for the client. Carries the full terms, not just a link, so it can be kept as proof. */
export function clientEmail(r: BookingAcceptance, termsHtml: string) {
  const s = CLIENT_EMAIL[r.locale];
  return {
    subject: s.subject,
    html: `
    <div dir="${r.locale === 'ar' ? 'rtl' : 'ltr'}" style="${WRAPPER}">
      <p>${s.intro}</p>
      <p><strong>${s.notBooking}</strong></p>
      ${row(s.date, formatAcceptanceDate(r.acceptedAt, r.locale))}
      ${row(s.service, s.serviceValue)}
      ${row(s.price, r.price)}
      <p><strong>${s.accepted}:</strong></p>
      <ul><li>${escapeHtml(r.acceptedTerms)}</li><li>${escapeHtml(r.acceptedWithdrawal)}</li></ul>
      ${row(s.reference, r._id)}
      <p>${s.contact} <a href="mailto:${COMPANY.email}">${COMPANY.email}</a>.</p>
      <hr>
      <h2>${s.terms} (${r.termsVersion})</h2>
      ${termsHtml}
    </div>`,
  };
}

export function priceText(locale: Locale) {
  const { base, vat, total } = CONSULTATION_PRICE[locale];
  const s = BOOKING_STRINGS[locale];
  return `${total} (${base} + ${vat} ${s.priceVat})`;
}
