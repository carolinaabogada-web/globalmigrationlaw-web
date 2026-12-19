import type { Locale } from '@/i18n/routing';
import { CONSULTATION_PRICE } from '@/lib/booking';
import type { BookingTexts } from '@/lib/bookingTexts';
import { BookingForm } from '@/components/booking/BookingForm';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { Kicker } from '@/components/ui/Kicker';

/**
 * Whole booking block (what's included, price and acceptance form), used
 * on the home page and on /reservar-consulta. The booking buttons jump
 * to its #reservar id.
 */
export function BookingSection({
  locale,
  texts,
  as: Title = 'h2',
}: {
  locale: Locale;
  texts: BookingTexts;
  as?: 'h1' | 'h2';
}) {
  const s = BOOKING_STRINGS[locale];
  const price = CONSULTATION_PRICE[locale];
  const CardTitle = Title === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id='reservar'
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      aria-labelledby='reservar-titulo'
      className='scroll-mt-[66px] bg-bg-alt px-5 py-14 lg:scroll-mt-[102px] lg:px-12 lg:py-24'
    >
      <div className='mx-auto max-w-[1160px]'>
        <div className='mb-8 text-center lg:mb-12'>
          <Kicker>{texts.kicker}</Kicker>
          <Title
            id='reservar-titulo'
            className='mb-4 font-serif text-[32px] leading-[1.15] text-primary lg:text-[48px]'
          >
            {texts.title}
          </Title>
          <p className='mx-auto mb-[22px] max-w-[620px] text-pretty text-[17px] leading-[1.65] text-ink-muted'>
            {texts.intro}
          </p>
          <ul className='flex flex-wrap justify-center gap-2.5'>
            {texts.badges.map((badge) => (
              <li
                key={badge}
                className='inline-flex items-center gap-2 rounded-full border border-border bg-card-bg px-4 py-2 text-[13px] font-semibold text-primary'
              >
                <span aria-hidden className='h-1.5 w-1.5 rounded-full bg-accent' />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className='grid gap-6 lg:grid-cols-[1fr_1.08fr]'>
          <div className='flex flex-col rounded-[18px] border border-t-4 border-border border-t-accent bg-card-bg px-[22px] py-7 lg:p-10'>
            <CardTitle className='mb-[22px] font-serif text-[25px] leading-tight text-primary'>
              {texts.summaryTitle}
            </CardTitle>
            <ul className='mb-[30px] flex flex-grow flex-col gap-3.5'>
              {texts.summaryItems.map((item) => (
                <li key={item} className='flex items-start gap-3 text-[15.5px] leading-[1.55] text-ink'>
                  <span
                    aria-hidden
                    className='mt-px flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full bg-bg-alt text-xs font-bold text-accent'
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <dl className='flex flex-col gap-2.5 border-t border-border pt-[18px] text-[15px] text-ink-muted'>
              <div className='flex justify-between gap-3'>
                <dt>{s.priceBase}</dt>
                <dd dir='ltr'>{price.base}</dd>
              </div>
              <div className='flex justify-between gap-3'>
                <dt>{s.priceVat}</dt>
                <dd dir='ltr'>{price.vat}</dd>
              </div>
              <div className='mt-1 flex items-baseline justify-between gap-3 border-t border-border pt-3.5 text-primary'>
                <dt className='text-lg font-bold'>{s.priceTotal}</dt>
                <dd dir='ltr' className='font-serif text-[32px] font-bold leading-tight'>
                  {price.total}
                </dd>
              </div>
            </dl>
            <p className='mt-2.5 text-end text-[12.5px] text-ink-soft'>{s.vatNote}</p>
          </div>

          <div className='rounded-[18px] bg-primary px-[22px] py-7 text-bg shadow-[0_24px_48px_rgba(31,56,100,0.28)] lg:p-10'>
            <CardTitle className='mb-3.5 font-serif text-[25px] leading-tight'>{texts.formTitle}</CardTitle>
            <p className='mb-6 text-[15.5px] leading-relaxed text-[#D5DAE4]'>{texts.formIntro}</p>
            <BookingForm locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
