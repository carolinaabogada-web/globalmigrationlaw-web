import type { Locale } from '@/i18n/routing';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { BOOKING_URL } from '@/lib/booking';
import { formatAcceptanceDate, type BookingAcceptance } from '@/lib/bookingAcceptance';
import { COMPANY } from '@/lib/company';
import { escapeHtml } from '@/lib/email';
import { localizedUrl } from '@/lib/seo';

const CLIENT_EMAIL: Record<
  Locale,
  {
    subject: string;
    title: string;
    intro: string;
    notBooking: string;
    date: string;
    service: string;
    serviceValue: string;
    price: string;
    accepted: string;
    terms: string;
    reference: string;
    pending: string;
    contact: string;
  }
> = {
  es: {
    subject: 'Copia de las condiciones que has aceptado | Global Migration Law',
    title: 'Condiciones aceptadas',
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
    pending: '¿Aún no has elegido la hora?',
    contact: 'Si no has sido tú o tienes alguna duda, escríbenos a',
  },
  en: {
    subject: 'Copy of the conditions you accepted | Global Migration Law',
    title: 'Conditions accepted',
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
    pending: 'Haven’t chosen a time yet?',
    contact: 'If this wasn’t you or you have any questions, write to us at',
  },
  ar: {
    subject: 'نسخة من الشروط التي قبلتها | Global Migration Law',
    title: 'الشروط المقبولة',
    intro: 'هذه نسخة من الشروط التي قبلتها من أجل استشارتك. يُرجى الاحتفاظ بها.',
    notBooking: 'هذه الرسالة لا تؤكد الموعد: ستتلقى التأكيد بعد اختيار الساعة والدفع في جدول المواعيد.',
    date: 'التاريخ والساعة (مدريد)',
    service: 'الخدمة',
    serviceValue: 'استشارة قانونية لمدة 30 دقيقة عبر مكالمة فيديو',
    price: 'السعر',
    accepted: 'لقد قبلت',
    terms: 'الشروط والأحكام المقبولة',
    reference: 'المرجع',
    pending: 'لم تختر الموعد بعد؟',
    contact: 'إذا لم تكن أنت من قام بذلك أو كان لديك أي سؤال، راسلنا على',
  },
};

// Same palette as app/globals.css. Email clients ignore CSS variables and
// many drop <style>, so every colour goes inline.
const NAVY = '#1F3864';
const GOLD = '#B08D45';
const INK = '#2B2E33';
const MUTED = '#6B6E74';
const BORDER = '#E7E2D6';
const CREAM = '#F2EEE3';
const PAPER = '#FBFAF8';
const SANS = "'Public Sans', Arial, Helvetica, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

const TERMS_STYLE: Record<string, string> = {
  h3: `margin:22px 0 6px;font-family:${SERIF};font-size:16px;font-weight:normal;color:${NAVY};`,
  p: 'margin:0 0 10px;',
  ul: 'margin:0 0 10px;padding:0 20px;',
  li: 'margin:0 0 6px;',
  blockquote: `margin:0 0 10px;padding:12px 16px;background:${CREAM};border-radius:8px;`,
  a: `color:${NAVY};`,
};

/** Writes the style of each tag inline in the plain HTML of the legal text. */
function styleTerms(html: string) {
  return html.replace(/<(h3|p|ul|li|blockquote|a)(?=[ >])/g, (tag, name) => `${tag} style="${TERMS_STYLE[name]}"`);
}

/**
 * Copy for the client. Carries the full terms, not just a link, so it can
 * be kept as proof. Laid out with tables because Outlook needs them.
 */
export function clientEmail(r: BookingAcceptance, termsHtml: string, logoUrl?: string) {
  const s = CLIENT_EMAIL[r.locale];
  const rtl = r.locale === 'ar';
  const dir = rtl ? 'rtl' : 'ltr';
  const start = rtl ? 'right' : 'left';
  const table = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';

  const detail = (label: string, value: string) => `
    <tr>
      <td width="38%" valign="top" align="${start}" style="padding:10px 0;border-bottom:1px solid ${BORDER};font-size:14px;color:${MUTED};">${escapeHtml(label)}</td>
      <td valign="top" align="${start}" style="padding:10px 0;border-bottom:1px solid ${BORDER};font-size:14px;font-weight:bold;color:${INK};">${escapeHtml(value)}</td>
    </tr>`;
  const check = (text: string) => `
    <tr>
      <td width="26" valign="top" align="${start}" style="padding:0 0 10px;font-size:15px;font-weight:bold;color:${GOLD};">&#10003;</td>
      <td valign="top" align="${start}" style="padding:0 0 10px;font-size:14px;line-height:1.55;color:${INK};">${escapeHtml(text)}</td>
    </tr>`;
  const heading = (text: string) =>
    `<h2 style="margin:28px 0 12px;font-family:${SERIF};font-size:19px;font-weight:normal;color:${NAVY};">${escapeHtml(text)}</h2>`;

  const brand = logoUrl
    ? `<img src="${escapeHtml(logoUrl)}" width="220" alt="Global Migration Law" style="display:block;margin:0 auto;width:220px;max-width:100%;height:auto;border:0;font-family:${SERIF};font-size:20px;color:${NAVY};">`
    : `<span style="font-family:${SERIF};font-size:22px;color:${NAVY};">Global Migration Law</span>`;

  return {
    subject: s.subject,
    html: `<!DOCTYPE html>
<html lang="${r.locale}" dir="${dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(s.subject)}</title>
</head>
<body style="margin:0;padding:0;background:${CREAM};">
<div style="display:none;max-height:0;overflow:hidden;">${s.intro}</div>
<table ${table} dir="${dir}" style="background:${CREAM};font-family:${SANS};color:${INK};">
  <tr><td align="center" style="padding:24px 12px;">
    <table ${table} style="max-width:600px;">
      <tr><td align="center" bgcolor="${PAPER}" style="padding:26px 24px 22px;background:${PAPER};border-top:6px solid ${NAVY};border-bottom:2px solid ${GOLD};border-radius:14px 14px 0 0;">${brand}</td></tr>
      <tr><td align="${start}" bgcolor="${PAPER}" style="padding:32px 28px;background:${PAPER};border-radius:0 0 14px 14px;font-size:15px;line-height:1.6;">
        <h1 style="margin:0 0 12px;font-family:${SERIF};font-size:27px;line-height:1.25;font-weight:normal;color:${NAVY};">${s.title}</h1>
        <p style="margin:0 0 22px;">${s.intro}</p>

        <table ${table} style="border-top:1px solid ${BORDER};">
          ${detail(s.service, s.serviceValue)}
          ${detail(s.price, r.price.replace(/ €/g, '\u00a0€'))}
          ${detail(s.date, formatAcceptanceDate(r.acceptedAt, r.locale))}
        </table>

        ${heading(s.accepted)}
        <table ${table}>
          ${check(r.acceptedTerms)}
          ${check(r.acceptedWithdrawal)}
        </table>

        <table ${table} style="margin-top:18px;">
          <tr><td align="center" bgcolor="${CREAM}" style="padding:22px 20px;background:${CREAM};border-radius:10px;">
            <p style="margin:0 0 16px;font-size:14px;">${s.notBooking}</p>
            <p style="margin:0 0 12px;font-size:14px;font-weight:bold;color:${NAVY};">${s.pending}</p>
            <a href="${BOOKING_URL}?email=${encodeURIComponent(r.email)}" style="display:inline-block;padding:13px 28px;background:${GOLD};border-radius:999px;font-size:15px;font-weight:bold;color:#1A1A1A;text-decoration:none;">${BOOKING_STRINGS[r.locale].submit}</a>
          </td></tr>
        </table>

        <p style="margin:24px 0 0;font-size:14px;">${s.contact} <a href="mailto:${COMPANY.email}" style="color:${NAVY};">${COMPANY.email}</a>.</p>

        <div style="margin-top:28px;border-top:1px solid ${BORDER};font-size:13px;line-height:1.6;color:#4B4F56;">
          ${heading(`${s.terms} (${r.termsVersion})`)}
          ${styleTerms(termsHtml)}
        </div>
      </td></tr>
      <tr><td align="center" style="padding:20px 16px;font-size:12px;line-height:1.6;color:${MUTED};">
        <strong>${COMPANY.legalName}</strong> · CIF ${COMPANY.cif}<br>
        ${COMPANY.address}<br>
        <a href="${COMPANY.phoneHref}" style="color:${MUTED};"><span dir="ltr">${COMPANY.phone}</span></a> · <a href="${localizedUrl('', r.locale)}" style="color:${MUTED};">${COMPANY.website}</a><br>
        ${s.reference}: <span dir="ltr">${r._id}</span>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`,
  };
}
