import type { Locale } from '@/i18n/routing';

export interface ConsentStrings {
  bannerLabel: string;
  bannerText: string;
  policyLink: string;
  accept: string;
  reject: string;
  configure: string;
  settingsTitle: string;
  settingsIntro: string;
  technicalTitle: string;
  technicalText: string;
  alwaysOn: string;
  analyticsTitle: string;
  analyticsText: string;
  marketingTitle: string;
  marketingText: string;
  acceptAll: string;
  rejectAll: string;
  save: string;
  close: string;
  /** Footer link that reopens the settings. */
  footerLink: string;
}

export const CONSENT_STRINGS: Record<Locale, ConsentStrings> = {
  es: {
    bannerLabel: 'Aviso de cookies',
    bannerText:
      'Usamos cookies técnicas para que la web funcione y, solo si las aceptas, cookies de analítica (Google) y de publicidad (Meta y LinkedIn) para medir las visitas y nuestras campañas.',
    policyLink: 'Política de cookies',
    accept: 'Aceptar',
    reject: 'Rechazar',
    configure: 'Configurar',
    settingsTitle: 'Configurar cookies',
    settingsIntro:
      'Elige qué cookies aceptas. Puedes cambiar tu elección cuando quieras desde «Configurar cookies», en el pie de página.',
    technicalTitle: 'Técnicas',
    technicalText:
      'Necesarias para que la web funcione: recuerdan tu idioma y tu elección sobre cookies.',
    alwaysOn: 'Siempre activas',
    analyticsTitle: 'Analítica',
    analyticsText:
      'Google Analytics y Google Tag Manager. Nos dicen cuántas personas visitan la web y qué páginas consultan.',
    marketingTitle: 'Publicidad',
    marketingText:
      'Meta Pixel y LinkedIn Insight Tag. Miden la eficacia de nuestros anuncios en Facebook, Instagram y LinkedIn.',
    acceptAll: 'Aceptar todas',
    rejectAll: 'Rechazar todas',
    save: 'Guardar selección',
    close: 'Cerrar',
    footerLink: 'Configurar cookies',
  },
  en: {
    bannerLabel: 'Cookie notice',
    bannerText:
      'We use technical cookies to make the website work and, only if you accept them, analytics (Google) and advertising (Meta and LinkedIn) cookies to measure visits and our campaigns.',
    policyLink: 'Cookie policy',
    accept: 'Accept',
    reject: 'Reject',
    configure: 'Settings',
    settingsTitle: 'Cookie settings',
    settingsIntro:
      'Choose which cookies you accept. You can change your choice at any time from “Cookie settings” in the footer.',
    technicalTitle: 'Technical',
    technicalText:
      'Needed for the website to work: they remember your language and your cookie choice.',
    alwaysOn: 'Always on',
    analyticsTitle: 'Analytics',
    analyticsText:
      'Google Analytics and Google Tag Manager. They tell us how many people visit the website and which pages they view.',
    marketingTitle: 'Advertising',
    marketingText:
      'Meta Pixel and LinkedIn Insight Tag. They measure how well our ads on Facebook, Instagram and LinkedIn work.',
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    save: 'Save choice',
    close: 'Close',
    footerLink: 'Cookie settings',
  },
  ar: {
    bannerLabel: 'إشعار ملفات تعريف الارتباط',
    bannerText:
      'نستخدم ملفات تعريف ارتباط تقنية ليعمل الموقع، و—فقط إذا قبلتها—ملفات تحليلات (Google) وإعلانات (Meta وLinkedIn) لقياس الزيارات وحملاتنا.',
    policyLink: 'سياسة ملفات تعريف الارتباط',
    accept: 'قبول',
    reject: 'رفض',
    configure: 'الإعدادات',
    settingsTitle: 'إعدادات ملفات تعريف الارتباط',
    settingsIntro:
      'اختر ملفات تعريف الارتباط التي تقبلها. يمكنك تغيير اختيارك في أي وقت من «إعدادات ملفات تعريف الارتباط» في تذييل الصفحة.',
    technicalTitle: 'تقنية',
    technicalText: 'ضرورية لعمل الموقع: تتذكر لغتك واختيارك بشأن ملفات تعريف الارتباط.',
    alwaysOn: 'مفعّلة دائماً',
    analyticsTitle: 'تحليلات',
    analyticsText:
      'Google Analytics وGoogle Tag Manager. تخبرنا بعدد زوار الموقع والصفحات التي يتصفحونها.',
    marketingTitle: 'إعلانات',
    marketingText:
      'Meta Pixel وLinkedIn Insight Tag. تقيس فعالية إعلاناتنا على Facebook وInstagram وLinkedIn.',
    acceptAll: 'قبول الكل',
    rejectAll: 'رفض الكل',
    save: 'حفظ الاختيار',
    close: 'إغلاق',
    footerLink: 'إعدادات ملفات تعريف الارتباط',
  },
};
