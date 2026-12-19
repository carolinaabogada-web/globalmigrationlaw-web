import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { SiteShell } from '@/components/layout/SiteShell';
import LocaleLayout, { generateMetadata, generateStaticParams } from '@/app/[locale]/layout';

vi.mock('@/sanity/lib/fetch', () => ({ getSiteSettings: vi.fn() }));
vi.mock('next-intl/server', () => ({ getMessages: vi.fn(async () => ({})) }));

const theme = { primary: '#123456', accent: '#9C7A32' };
const settings = {
  whatsappNumber: '+34 621 058 576',
  navHome: { es: 'Inicio' },
  navSpecialties: { es: 'Especialidades' },
  navAbout: { es: 'Quiénes Somos' },
  navTeam: { es: 'Nuestro Equipo' },
  theme,
};
const mockSettings = (value: unknown) => vi.mocked(getSiteSettings).mockResolvedValue(value as never);

describe('SiteShell', () => {
  it('wraps the page with header, footer, theme and WhatsApp', async () => {
    mockSettings(settings);
    const { container } = render(await SiteShell({ locale: 'es', children: <p>Contenido</p> }));
    expect(within(screen.getByRole('main')).getByText('Contenido')).toBeInTheDocument();
    expect(container.querySelector('style')?.textContent).toContain('--color-primary:#123456');
    expect(container.querySelector('a[href^="https://wa.me/34621058576"]')).toBeInTheDocument();
  });

  it('has the booking link as a button in the header and as a normal link in the footer', async () => {
    mockSettings(settings);
    render(await SiteShell({ locale: 'es', children: null }));
    const inHeader = within(screen.getByRole('banner')).getAllByRole('link', { name: 'Reservar consulta' });
    expect(inHeader[0]).toHaveAttribute('data-track-event', 'cta_click');
    const inFooter = within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Reservar consulta' });
    expect(inFooter).toHaveAttribute('href', '/reservar-consulta');
  });

  it('still renders, with the booking link, when Sanity is down', async () => {
    mockSettings(null);
    const { container } = render(await SiteShell({ locale: 'en', children: <p>Content</p> }));
    expect(screen.getByText('Content')).toBeInTheDocument();
    expect(container.querySelector('style')).toBeNull();
    expect(screen.getAllByRole('link', { name: 'Book a consultation' }).length).toBeGreaterThan(0);
  });
});

describe('locale layout', () => {
  it('is built for the three languages', () => {
    expect(generateStaticParams()).toEqual([{ locale: 'es' }, { locale: 'en' }, { locale: 'ar' }]);
  });

  it('renders the shell in the language of the URL', async () => {
    mockSettings(settings);
    const layout = await LocaleLayout({ children: 'x', params: Promise.resolve({ locale: 'ar' }) });
    expect(layout).toMatchObject({ type: SiteShell, props: { locale: 'ar' } });
  });

  it('sets no icons when there is no favicon in Sanity', async () => {
    mockSettings(null);
    expect(await generateMetadata()).toEqual({});
  });
});
