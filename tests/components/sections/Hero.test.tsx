import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/sections/Hero';

describe('Hero', () => {
  it('renders the headline, subtitle and CTA links', () => {
    render(
      <Hero
        locale="es"
        kicker="Kicker"
        headline="Headline"
        subtitle="Subtitle"
        ctaPrimary="Habla con nosotros"
        ctaSecondary="Ver especialidades"
        waLink="https://wa.me/123"
        credentials={['Credential one', 'Credential two']}
      />,
    );

    expect(screen.getByText('Kicker')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Headline' })).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Habla con nosotros' })).toHaveAttribute(
      'href',
      'https://wa.me/123',
    );
    expect(screen.getByRole('link', { name: 'Ver especialidades' })).toHaveAttribute(
      'href',
      '#especialidades',
    );
    expect(screen.getByText('Credential one')).toBeInTheDocument();
    expect(screen.getByText('Credential two')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Habla con nosotros' })).toHaveAttribute(
      'data-track-event',
      'whatsapp_click',
    );
    expect(screen.getByRole('link', { name: 'Ver especialidades' })).toHaveAttribute(
      'data-track-event',
      'cta_click',
    );
  });

  it('renders the background image when imageUrl is given', () => {
    render(<Hero locale="es" waLink="https://wa.me/123" credentials={[]} imageUrl="/hero.jpg" />);
    expect(screen.getByAltText('Spanish passport and flag')).toHaveAttribute('src', '/hero.jpg');
  });

  it('renders no image when imageUrl is missing', () => {
    render(<Hero locale="es" waLink="https://wa.me/123" credentials={[]} />);
    expect(screen.queryByAltText('Spanish passport and flag')).not.toBeInTheDocument();
  });

  it('shows only the booking button when no other CTA is provided', () => {
    render(<Hero locale="es" waLink="https://wa.me/123" credentials={[]} />);
    const [booking, ...others] = screen.getAllByRole('link');
    expect(booking).toHaveTextContent('Reservar consulta');
    expect(booking).toHaveAttribute('href', '#reservar');
    expect(others).toHaveLength(0);
  });
});
