import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { usePathname } from '@/i18n/navigation';
import { BookingLink } from '@/components/booking/BookingLink';

describe('BookingLink', () => {
  beforeEach(() => vi.mocked(usePathname).mockReturnValue('/'));

  it.each([
    ['es', 'Reservar consulta'],
    ['en', 'Book a consultation'],
    ['ar', 'احجز استشارة'],
  ] as const)('has its label in %s', (locale, label) => {
    render(<BookingLink locale={locale} placement='header' className='extra' />);
    expect(screen.getByRole('link', { name: label })).toHaveClass('extra');
  });

  it.each([
    ['/', '#reservar'],
    ['/reservar-consulta', '#reservar'],
    ['/equipo', '/reservar-consulta'],
  ])('on %s goes to %s', (pathname, href) => {
    vi.mocked(usePathname).mockReturnValue(pathname);
    render(<BookingLink locale='es' placement='header' />);
    expect(screen.getByRole('link')).toHaveAttribute('href', href);
  });

  it('reports where it was clicked and calls onClick', () => {
    const onClick = vi.fn();
    render(<BookingLink locale='es' placement='menu_movil' onClick={onClick} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('data-track-event', 'cta_click');
    expect(JSON.parse(link.getAttribute('data-track-params')!).ubicacion).toBe('menu_movil');
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
