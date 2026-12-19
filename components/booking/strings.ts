import type { Locale } from '@/i18n/routing';

/**
 * Copy for the booking section and page. The commercial texts can be
 * changed in Sanity (see lib/bookingTexts.ts); these are the defaults. The two checkbox texts are the exact
 * wording the firm asked for; [label](href) marks a link.
 */
export interface BookingStrings {
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  badges: string[];
  summaryTitle: string;
  summaryItems: string[];
  priceBase: string;
  priceVat: string;
  priceTotal: string;
  vatNote: string;
  formTitle: string;
  formIntro: string;
  emailLabel: string;
  emailPlaceholder: string;
  emailNote: string;
  acceptTerms: string;
  acceptWithdrawal: string;
  submit: string;
  hint: string;
  secureNote: string;
}

export const BOOKING_STRINGS: Record<Locale, BookingStrings> = {
  es: {
    navLabel: 'Reservar consulta',
    metaTitle: 'Reserva tu consulta | Global Migration Law',
    metaDescription:
      'Consulta jurídica de 60 minutos por videollamada sobre extranjería o nacionalidad con la abogada Carolina Díaz Calderón. 100 € (IVA incluido), pago seguro online.',
    kicker: 'Consulta online',
    title: 'Reserva tu consulta',
    intro:
      'Una consulta jurídica de 60 minutos por videollamada sobre extranjería o nacionalidad, con información clara y trato cercano.',
    badges: ['60 minutos', 'Videollamada por Google Meet', 'En español o inglés'],
    summaryTitle: 'Qué incluye',
    summaryItems: [
      '60 minutos con la abogada Carolina Díaz Calderón (ICAM 97778).',
      'Análisis de tu situación y de las opciones que tienes.',
      'Por videollamada: recibirás el enlace de Google Meet por email.',
      'Cambio o cancelación gratis hasta 24 horas antes.',
      'Si necesitas que tramitemos tu expediente, te enviaremos un presupuesto aparte.',
    ],
    priceBase: 'Consulta',
    priceVat: 'IVA (21 %)',
    priceTotal: 'Total',
    vatNote: 'IVA incluido',
    formTitle: 'Antes de reservar',
    formIntro:
      'Acepta las condiciones y continúa a nuestra agenda. Allí eliges el día y la hora y pagas la consulta.',
    emailLabel: 'Tu email',
    emailPlaceholder: 'nombre@correo.com',
    emailNote: 'Te enviaremos una copia de las condiciones que aceptas, con la fecha y la hora.',
    acceptTerms:
      'He leído y acepto los [Términos y condiciones](/terminos-y-condiciones) y la [Política de privacidad](/politica-de-privacidad).',
    acceptWithdrawal:
      'Solicito que la consulta se preste durante el plazo de desistimiento y entiendo que, una vez realizada, pierdo ese derecho.',
    submit: 'Elegir hora y pagar',
    hint: 'Escribe tu email y marca las dos casillas para continuar.',
    secureNote:
      'La agenda es de HubSpot y el pago lo procesa Stripe. Nosotros no vemos ni guardamos los datos de tu tarjeta.',
  },
  en: {
    navLabel: 'Book a consultation',
    metaTitle: 'Book your consultation | Global Migration Law',
    metaDescription:
      '60-minute legal consultation by video call on immigration or nationality with lawyer Carolina Díaz Calderón. €100 (VAT included), secure online payment.',
    kicker: 'Online consultation',
    title: 'Book your consultation',
    intro:
      'A 60-minute legal consultation by video call on immigration or nationality, with clear information and close attention.',
    badges: ['60 minutes', 'Google Meet video call', 'In Spanish or English'],
    summaryTitle: 'What’s included',
    summaryItems: [
      '60 minutes with lawyer Carolina Díaz Calderón (ICAM 97778).',
      'A review of your situation and the options available to you.',
      'By video call: you’ll receive the Google Meet link by email.',
      'Free rescheduling or cancellation up to 24 hours before.',
      'If you need us to handle your case, we’ll send you a separate quote.',
    ],
    priceBase: 'Consultation',
    priceVat: 'VAT (21%)',
    priceTotal: 'Total',
    vatNote: 'VAT included',
    formTitle: 'Before you book',
    formIntro:
      'Accept the conditions and continue to our calendar. There you choose the day and time and pay for the consultation.',
    emailLabel: 'Your email',
    emailPlaceholder: 'name@email.com',
    emailNote: 'We’ll send you a copy of the conditions you accept, with the date and time.',
    acceptTerms:
      'I have read and accept the [Terms and conditions](/terminos-y-condiciones) and the [Privacy policy](/politica-de-privacidad).',
    acceptWithdrawal:
      'I request that the consultation be provided during the withdrawal period and understand that, once it has taken place, I lose that right.',
    submit: 'Choose a time and pay',
    hint: 'Enter your email and tick both boxes to continue.',
    secureNote:
      'The calendar is run by HubSpot and payment is processed by Stripe. We never see or store your card details.',
  },
  ar: {
    navLabel: 'احجز استشارة',
    metaTitle: 'احجز استشارتك | Global Migration Law',
    metaDescription:
      'استشارة قانونية لمدة 60 دقيقة عبر مكالمة فيديو في شؤون الهجرة أو الجنسية مع المحامية كارولينا دياث كالديرون. 100 € (شاملة الضريبة)، دفع آمن عبر الإنترنت.',
    kicker: 'استشارة عبر الإنترنت',
    title: 'احجز استشارتك',
    intro:
      'استشارة قانونية لمدة 60 دقيقة عبر مكالمة فيديو في شؤون الهجرة أو الجنسية، بمعلومات واضحة واهتمام شخصي.',
    badges: ['60 دقيقة', 'مكالمة فيديو عبر Google Meet', 'بالإسبانية أو الإنجليزية'],
    summaryTitle: 'ما تتضمنه',
    summaryItems: [
      '60 دقيقة مع المحامية كارولينا دياث كالديرون (نقابة مدريد رقم 97778).',
      'تحليل وضعك والخيارات المتاحة لك.',
      'عبر مكالمة فيديو: ستتلقى رابط Google Meet عبر البريد الإلكتروني.',
      'تغيير الموعد أو إلغاؤه مجاناً حتى 24 ساعة قبله.',
      'إذا احتجت إلى أن نتابع ملفك، نرسل إليك عرض سعر منفصلاً.',
    ],
    priceBase: 'الاستشارة',
    priceVat: 'ضريبة القيمة المضافة (21 %)',
    priceTotal: 'المجموع',
    vatNote: 'شاملة الضريبة',
    formTitle: 'قبل الحجز',
    formIntro: 'اقبل الشروط وانتقل إلى جدول مواعيدنا، حيث تختار اليوم والساعة وتدفع ثمن الاستشارة.',
    emailLabel: 'بريدك الإلكتروني',
    emailPlaceholder: 'name@email.com',
    emailNote: 'سنرسل إليك نسخة من الشروط التي تقبلها، مع التاريخ والساعة.',
    acceptTerms:
      'قرأت وأقبل [الشروط والأحكام](/terminos-y-condiciones) و[سياسة الخصوصية](/politica-de-privacidad).',
    acceptWithdrawal:
      'أطلب تقديم الاستشارة خلال مهلة العدول، وأفهم أنني أفقد هذا الحق بمجرد إجرائها.',
    submit: 'اختر الموعد وادفع',
    hint: 'اكتب بريدك الإلكتروني وضع علامة في المربعين للمتابعة.',
    secureNote:
      'جدول المواعيد مقدَّم من HubSpot وتُعالَج المدفوعات عبر Stripe. لا نطّلع على بيانات بطاقتك ولا نحتفظ بها.',
  },
};
