import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { NotFoundContent } from '@/components/notFound/NotFoundContent';

vi.mock('@/sanity/lib/fetch', () => ({ getSiteSettings: vi.fn() }));

async function renderNotFound(locale: string, settings: unknown = { whatsappNumber: '+34 621 058 576' }) {
  vi.mocked(getSiteSettings).mockResolvedValue(settings as never);
  render(await NotFoundContent({ locale: locale as 'es' | 'en' | 'ar' }));
}

describe('404 page', () => {
  it('shows the Spanish 404 with links home, to specialties and WhatsApp', async () => {
    await renderNotFound('es');
    expect(screen.getByRole('heading', { level: 1, name: 'Esta página no existe' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Ver especialidades' })).toHaveAttribute('href', '/especialidades');
    expect(screen.getByRole('link', { name: /Escríbenos por WhatsApp/ }).getAttribute('href')).toMatch(
      /^https:\/\/wa\.me\/34621058576/,
    );
  });

  it('is translated and right-to-left in Arabic', async () => {
    await renderNotFound('ar');
    const heading = screen.getByRole('heading', { level: 1, name: 'هذه الصفحة غير موجودة' });
    expect(heading.closest('section')).toHaveAttribute('dir', 'rtl');
  });

  it('still renders without Sanity, just without the WhatsApp link', async () => {
    await renderNotFound('en', null);
    expect(screen.getByRole('heading', { level: 1, name: 'This page doesn’t exist' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /WhatsApp/ })).toBeNull();
  });

});
