import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BookingSection } from '@/components/sections/BookingSection';
import { getBookingTexts } from '@/lib/bookingTexts';

const texts = {
  ...getBookingTexts(null, 'es'),
  title: 'Reserva aquí',
  badges: ['30 minutos', 'Google Meet'],
  summaryItems: ['Punto uno', 'Punto dos'],
};

describe('BookingSection', () => {
  it('shows the texts it receives, the price breakdown and the form', () => {
    const { container } = render(<BookingSection locale='es' texts={texts} />);
    expect(container.querySelector('section#reservar')).toHaveAccessibleName('Reserva aquí');
    expect(screen.getByText('Google Meet')).toBeInTheDocument();
    expect(screen.getByText('Punto uno')).toBeInTheDocument();
    expect(screen.getByText('Punto dos')).toBeInTheDocument();
    for (const price of ['82,64 €', '17,36 €', '100,00 €', 'IVA incluido']) {
      expect(screen.getByText(price)).toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: 'Elegir hora y pagar' })).toBeDisabled();
  });

  it('is an h2 with h3 cards inside the home page', () => {
    render(<BookingSection locale='es' texts={texts} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Reserva aquí');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  it('is the h1 with h2 cards on its own page', () => {
    render(<BookingSection as='h1' locale='es' texts={texts} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Reserva aquí');
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
  });

  it('is right-to-left in Arabic', () => {
    const { container } = render(<BookingSection locale='ar' texts={getBookingTexts(null, 'ar')} />);
    expect(container.querySelector('section')).toHaveAttribute('dir', 'rtl');
  });
});
