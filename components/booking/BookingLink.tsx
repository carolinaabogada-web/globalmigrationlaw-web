'use client';

import type { Locale } from '@/i18n/routing';
import { Link, usePathname } from '@/i18n/navigation';
import { BOOKING_PATH } from '@/lib/booking';
import { cn } from '@/lib/utils';
import { BOOKING_STRINGS } from './strings';

/**
 * Gold "book a consultation" button. Where the booking section is already
 * on the page (home and the booking page) it jumps to it; elsewhere it
 * opens the booking page. `placement` tells the clicks apart in analytics.
 */
export function BookingLink({
  locale,
  placement,
  className,
  onClick,
}: {
  locale: Locale;
  placement: 'header' | 'menu_movil' | 'hero';
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const props = {
    onClick,
    'data-track-event': 'cta_click',
    'data-track-params': JSON.stringify({ cta: 'reservar_consulta', ubicacion: placement }),
    className: cn(
      'items-center justify-center whitespace-nowrap rounded-full bg-cta font-bold tracking-[0.3px] text-[#1C1A12] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft',
      className,
    ),
  };
  const label = BOOKING_STRINGS[locale].navLabel;

  return pathname === '/' || pathname === BOOKING_PATH ? (
    <a href='#reservar' {...props}>
      {label}
    </a>
  ) : (
    <Link href={BOOKING_PATH} {...props}>
      {label}
    </Link>
  );
}
