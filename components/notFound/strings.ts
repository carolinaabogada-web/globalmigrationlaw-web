import type { Locale } from '@/i18n/routing';

export const NOT_FOUND_STRINGS: Record<
  Locale,
  { kicker: string; title: string; text: string; home: string; specialties: string; contact: string }
> = {
  es: {
    kicker: 'Error 404',
    title: 'Esta página no existe',
    text: 'Puede que el enlace esté mal escrito o que la página se haya movido. Desde aquí puedes volver al inicio, ver en qué te podemos ayudar o escribirnos directamente.',
    home: 'Volver al inicio',
    specialties: 'Ver especialidades',
    contact: 'Escríbenos por WhatsApp',
  },
  en: {
    kicker: 'Error 404',
    title: 'This page doesn’t exist',
    text: 'The link may be mistyped or the page may have moved. From here you can go back to the home page, see how we can help you or message us directly.',
    home: 'Back to home',
    specialties: 'View specialties',
    contact: 'Message us on WhatsApp',
  },
  ar: {
    kicker: 'خطأ 404',
    title: 'هذه الصفحة غير موجودة',
    text: 'ربما كُتب الرابط بشكل خاطئ أو نُقلت الصفحة. يمكنك من هنا العودة إلى الصفحة الرئيسية، أو الاطلاع على كيف يمكننا مساعدتك، أو مراسلتنا مباشرة.',
    home: 'العودة إلى الصفحة الرئيسية',
    specialties: 'عرض التخصصات',
    contact: 'راسلنا عبر واتساب',
  },
};
