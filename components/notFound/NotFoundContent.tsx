import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { buildWhatsAppLink } from '@/lib/utils';
import { Kicker } from '@/components/ui/Kicker';
import { NOT_FOUND_STRINGS } from '@/components/notFound/strings';

/** Body of the site's 404 page (see app/not-found.tsx). */
export async function NotFoundContent({ locale }: { locale: Locale }) {
  const s = NOT_FOUND_STRINGS[locale];

  let waLink: string | null = null;
  try {
    const settings = await getSiteSettings();
    if (settings?.whatsappNumber) {
      waLink = buildWhatsAppLink(settings.whatsappNumber, locale, settings.whatsappDefaultMessage);
    }
  } catch {
    // Without Sanity the page still works; it just skips the WhatsApp button.
  }

  return (
    <section
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className='relative overflow-hidden px-5 py-24 md:px-12 md:py-32'
    >
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif text-[38vw] leading-none text-primary opacity-[0.05] md:text-[300px]'
      >
        404
      </div>
      <div className='relative mx-auto max-w-2xl animate-fade-up text-center'>
        <Kicker>{s.kicker}</Kicker>
        <h1 className='font-serif text-[34px] leading-tight text-primary md:text-[46px]'>{s.title}</h1>
        <div aria-hidden className='mx-auto my-6 h-[3px] w-16 rounded-full bg-accent' />
        <p className='mx-auto max-w-xl text-[16px] leading-relaxed text-ink-muted md:text-[17px]'>{s.text}</p>
        <div className='mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row'>
          <Link
            href='/'
            className='inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-[15px] font-bold text-bg no-underline transition-colors hover:bg-primary-dark'
          >
            {s.home}
          </Link>
          <Link
            href='/especialidades'
            className='inline-flex min-h-12 items-center justify-center rounded-full border border-primary px-7 py-3 text-[15px] font-bold text-primary no-underline transition-colors hover:bg-primary hover:text-bg'
          >
            {s.specialties}
          </Link>
        </div>
        {waLink ? (
          <a
            href={waLink}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-6 inline-block text-[15px] font-semibold text-accent underline-offset-4 hover:underline'
          >
            {s.contact} {locale === 'ar' ? '←' : '→'}
          </a>
        ) : null}
      </div>
    </section>
  );
}
