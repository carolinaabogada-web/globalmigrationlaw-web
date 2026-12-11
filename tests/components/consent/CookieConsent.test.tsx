import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CookieConsent, CookieSettingsLink } from '@/components/consent/CookieConsent';
import { getConsent, saveConsent } from '@/lib/consent';

vi.mock('next-intl', () => ({ useLocale: () => 'es' }));

function clearCookies() {
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

beforeAll(() => {
  // jsdom has no <dialog> modal support.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
  };
});

describe('CookieConsent', () => {
  afterEach(clearCookies);

  it('shows the banner with Accept, Reject and Settings when there is no choice', () => {
    render(<CookieConsent />);
    expect(screen.getByRole('region', { name: 'Aviso de cookies' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Aceptar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Rechazar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Configurar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Política de cookies' })).toHaveAttribute(
      'href',
      '/politica-de-cookies',
    );
  });

  it('gives Reject exactly the same styling as Accept', () => {
    render(<CookieConsent />);
    expect(screen.getByRole('button', { name: 'Rechazar' }).className).toBe(
      screen.getByRole('button', { name: 'Aceptar' }).className,
    );
  });

  it('loads no tracking script before consent', () => {
    vi.stubEnv('NEXT_PUBLIC_GA4_ID', 'G-TEST');
    vi.stubEnv('NEXT_PUBLIC_META_PIXEL_ID', '123');
    const { container } = render(<CookieConsent />);
    expect(container.querySelector('script')).toBeNull();
  });

  it('rejecting hides the banner and keeps scripts off', async () => {
    vi.stubEnv('NEXT_PUBLIC_GA4_ID', 'G-TEST');
    const { container } = render(<CookieConsent />);
    await userEvent.click(screen.getByRole('button', { name: 'Rechazar' }));
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(getConsent()).toMatchObject({ analytics: false, marketing: false });
    expect(container.querySelector('script')).toBeNull();
  });

  it('accepting loads analytics and advertising scripts', async () => {
    vi.stubEnv('NEXT_PUBLIC_GA4_ID', 'G-TEST');
    vi.stubEnv('NEXT_PUBLIC_META_PIXEL_ID', '123');
    const { container } = render(<CookieConsent />);
    await userEvent.click(screen.getByRole('button', { name: 'Aceptar' }));
    expect(getConsent()).toMatchObject({ analytics: true, marketing: true });
    expect(container.querySelector('script[src*="gtag/js?id=G-TEST"]')).not.toBeNull();
    expect(container.querySelector('#meta-pixel-init')).not.toBeNull();
  });

  it('lets the visitor accept only analytics from the settings panel', async () => {
    vi.stubEnv('NEXT_PUBLIC_GA4_ID', 'G-TEST');
    vi.stubEnv('NEXT_PUBLIC_META_PIXEL_ID', '123');
    const { container } = render(<CookieConsent />);
    await userEvent.click(screen.getByRole('button', { name: 'Configurar' }));
    await userEvent.click(screen.getByRole('switch', { name: /Analítica/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Guardar selección' }));

    expect(getConsent()).toMatchObject({ analytics: true, marketing: false });
    expect(container.querySelector('#ga4-init')).not.toBeNull();
    expect(container.querySelector('#meta-pixel-init')).toBeNull();
  });

  it('reopens the settings from the footer link after a choice', async () => {
    saveConsent({ analytics: false, marketing: false });
    render(
      <>
        <CookieConsent />
        <CookieSettingsLink label='Configurar cookies' />
      </>,
    );
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    await act(() => userEvent.click(screen.getByRole('button', { name: 'Configurar cookies' })));
    expect(document.querySelector('dialog')).toHaveAttribute('open');
  });
});
