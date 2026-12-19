import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import {
  getAboutPage,
  getHomePage,
  getLegalPage,
  getSiteSettings,
  getSpecialtiesPage,
  getTeamPage,
} from '@/sanity/lib/fetch';
import { bookingFields } from '@/lib/bookingTexts';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { LEGAL_SLUGS } from '@/lib/legal';
import { SITE_URL } from '@/lib/seo';
import HomePage, { generateMetadata as homeMetadata } from '@/app/[locale]/page';
import BookingPage, { generateMetadata as bookingMetadata } from '@/app/[locale]/reservar-consulta/page';
import SpecialtiesPage, { generateMetadata as specialtiesMetadata } from '@/app/[locale]/especialidades/page';
import TeamPage, { generateMetadata as teamMetadata } from '@/app/[locale]/equipo/page';
import AboutPage, { generateMetadata as aboutMetadata } from '@/app/[locale]/quienes-somos/page';
import * as avisoLegal from '@/app/[locale]/aviso-legal/page';
import * as privacidad from '@/app/[locale]/politica-de-privacidad/page';
import * as cookies from '@/app/[locale]/politica-de-cookies/page';
import * as terminos from '@/app/[locale]/terminos-y-condiciones/page';

vi.mock('@/sanity/lib/fetch', () => ({
  getAboutPage: vi.fn(),
  getHomePage: vi.fn(),
  getLegalPage: vi.fn(),
  getSiteSettings: vi.fn(),
  getSpecialtiesPage: vi.fn(),
  getTeamPage: vi.fn(),
}));

type AppLocale = 'es' | 'en' | 'ar';
const params = (locale: AppLocale = 'es') => ({ params: Promise.resolve({ locale }) });
const resolveWith = (mock: unknown, value: unknown) =>
  (mock as ReturnType<typeof vi.fn>).mockResolvedValue(value);

beforeEach(() => {
  resolveWith(getSiteSettings, { whatsappNumber: '+34 621 058 576' });
  resolveWith(getLegalPage, null);
});

describe('home page', () => {
  const home = { heroHeadline: { es: 'Abogada de extranjería' }, faqTitle: { es: 'Preguntas' }, faqItems: [{ question: { es: '¿Sí?' }, answer: { es: 'Sí' } }] };
  const section = () => document.querySelector<HTMLElement>('#reservar')!;

  it('shows the booking section with the texts from Sanity, right after the lawyer', async () => {
    resolveWith(getHomePage, {
      ...home,
      featuredSpecialties: [{ _id: 'a', title: { es: 'Nómada' }, iconKey: 'nomada' }],
      ...bookingFields(),
      bookingTitle: { es: 'Título editado' },
    });
    render(await HomePage(params()));
    expect(within(section()).getByRole('heading', { level: 2, name: 'Título editado' })).toBeInTheDocument();
    expect(section().previousElementSibling).toHaveAttribute('id', 'tu-abogada');
    expect(section().nextElementSibling).toHaveAttribute('id', 'especialidades');
  });

  it.each(['es', 'en', 'ar'] as const)('falls back to the texts in code in %s', async (locale) => {
    resolveWith(getHomePage, home);
    render(await HomePage(params(locale)));
    const s = BOOKING_STRINGS[locale];
    expect(within(section()).getByRole('heading', { name: s.title })).toBeInTheDocument();
    for (const item of [...s.badges, ...s.summaryItems]) {
      expect(within(section()).getByText(item)).toBeInTheDocument();
    }
  });

  it('is a 404, not a crash, when the URL is not a language', async () => {
    resolveWith(getHomePage, home);
    await expect(HomePage(params('favicon.ico' as AppLocale))).rejects.toThrow('NEXT_NOT_FOUND');
  });

  it('takes its metadata from Sanity', async () => {
    resolveWith(getHomePage, home);
    expect(await homeMetadata(params())).toMatchObject({ title: 'Abogada de extranjería' });
    resolveWith(getHomePage, null);
    expect(await homeMetadata(params())).toMatchObject({ title: 'Global Migration Law' });
  });
});

describe('booking page', () => {
  beforeEach(() => resolveWith(getHomePage, null));

  it('uses the same Sanity texts as the home page', async () => {
    resolveWith(getHomePage, { bookingTitle: { es: 'Título editado' } });
    render(await BookingPage(params()));
    expect(screen.getByRole('heading', { level: 1, name: 'Título editado' })).toBeInTheDocument();
  });

  it('shows what is included, the price breakdown and the form', async () => {
    render(await BookingPage(params()));
    expect(screen.getByRole('heading', { level: 1, name: 'Reserva tu consulta' })).toBeInTheDocument();
    for (const price of ['82,64 €', '17,36 €', '100,00 €']) expect(screen.getByText(price)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Elegir hora y pagar' })).toBeDisabled();
  });

  it('is right-to-left in Arabic', async () => {
    const { container } = render(await BookingPage(params('ar')));
    expect(container.querySelector('section')).toHaveAttribute('dir', 'rtl');
  });

  it('has its own metadata', async () => {
    const meta = await bookingMetadata(params('en'));
    expect(meta.title).toBe('Book your consultation | Global Migration Law');
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/en/reservar-consulta`);
  });
});

describe('content pages', () => {
  it('specialties: lists them', async () => {
    resolveWith(getSpecialtiesPage, {
      title: { es: 'Especialidades' },
      items: [{ _id: 'a', title: { es: 'Nómada digital' }, iconKey: 'nomada' }],
    });
    render(await SpecialtiesPage(params()));
    expect(screen.getByRole('heading', { level: 1, name: 'Especialidades' })).toBeInTheDocument();
    expect(screen.getByText('Nómada digital')).toBeInTheDocument();
    expect((await specialtiesMetadata(params())).title).toBe('Especialidades');
  });

  it('team: shows the lead and the initials of who has no photo', async () => {
    resolveWith(getTeamPage, {
      title: { es: 'Equipo' },
      lead: { name: 'Carolina Díaz' },
      collaborators: [{ _id: 'b', name: 'Ana Ruiz Gil' }],
    });
    render(await TeamPage(params()));
    expect(screen.getByText('Carolina Díaz')).toBeInTheDocument();
    expect(screen.getByText('AR')).toBeInTheDocument();
    expect((await teamMetadata(params())).title).toBe('Equipo');
  });

  it('about: shows history and values', async () => {
    resolveWith(getAboutPage, {
      historyTitle: { es: 'Historia' },
      values: [{ title: { es: 'Cercanía' } }],
    });
    render(await AboutPage(params()));
    expect(screen.getByText('Historia')).toBeInTheDocument();
    expect(screen.getByText('Cercanía')).toBeInTheDocument();
    expect((await aboutMetadata(params())).title).toBe('Historia');
  });

  it.each([
    ['home', HomePage, getHomePage],
    ['specialties', SpecialtiesPage, getSpecialtiesPage],
    ['team', TeamPage, getTeamPage],
    ['about', AboutPage, getAboutPage],
  ])('%s: points to the studio when Sanity has no content', async (_name, Page, getter) => {
    resolveWith(getter, null);
    resolveWith(getSiteSettings, null);
    render(await Page(params()));
    expect(screen.getByRole('link', { name: '/studio' })).toBeInTheDocument();
  });
});

describe('legal pages', () => {
  const pages = {
    'aviso-legal': [avisoLegal, 'Aviso legal'],
    'politica-de-privacidad': [privacidad, 'Política de privacidad'],
    'politica-de-cookies': [cookies, 'Política de cookies'],
    'terminos-y-condiciones': [terminos, 'Términos y condiciones'],
  } as const;

  it.each(LEGAL_SLUGS)('%s shows its own text and metadata', async (slug) => {
    const [page, title] = pages[slug];
    render(await page.default(params()));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(new RegExp(title, 'i'));
    const meta = await page.generateMetadata(params());
    expect(String(meta.title)).toMatch(/\| Global Migration Law$/);
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/${slug}`);
  });
});
