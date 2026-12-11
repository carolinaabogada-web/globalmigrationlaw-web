import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/layout/Footer';

const navItems = [
  { href: '/', label: 'Inicio' },
  { href: '/equipo', label: 'Equipo' },
];

describe('Footer', () => {
  it('renders nav items as links', () => {
    render(<Footer navItems={navItems} />);
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Equipo' })).toHaveAttribute('href', '/equipo');
  });

  it('renders the logo image when logoFooterUrl is given', () => {
    render(<Footer navItems={navItems} logoFooterUrl="/logo-footer.png" />);
    expect(screen.getByAltText('Global Migration Law')).toHaveAttribute('src', '/logo-footer.png');
  });

  it('falls back to text when no logoFooterUrl is given', () => {
    render(<Footer navItems={navItems} />);
    expect(screen.getByText('Global Migration Law')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows the company data and links to the four legal pages', () => {
    render(<Footer navItems={navItems} />);
    expect(screen.getByText('Global Migration Law, S.L.')).toBeInTheDocument();
    expect(screen.getByText(/CIF B05838545/)).toBeInTheDocument();
    for (const [name, href] of [
      ['Aviso legal', '/aviso-legal'],
      ['Términos y condiciones', '/terminos-y-condiciones'],
      ['Política de privacidad', '/politica-de-privacidad'],
      ['Política de cookies', '/politica-de-cookies'],
    ]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    }
    expect(screen.getByRole('button', { name: 'Configurar cookies' })).toBeInTheDocument();
  });

  it('translates the legal links', () => {
    render(<Footer locale='en' navItems={navItems} />);
    expect(screen.getByRole('link', { name: 'Legal notice' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cookie settings' })).toBeInTheDocument();
  });

  it('renders copyright and tagline text', () => {
    render(<Footer navItems={navItems} copyright="© 2026" tagline="Tagline" />);
    expect(screen.getByText('© 2026')).toBeInTheDocument();
    expect(screen.getByText('Tagline')).toBeInTheDocument();
  });
});
