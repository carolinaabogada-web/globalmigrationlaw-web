import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BookingForm } from '@/components/booking/BookingForm';
import { trackEvent } from '@/lib/analytics';
import { BOOKING_URL } from '@/lib/booking';
import { acceptedTexts } from '@/lib/bookingAcceptance';
import { bookingAcceptanceSchema } from '@/lib/validations/bookingAcceptance';

vi.mock('@/lib/analytics', () => ({ trackEvent: vi.fn() }));

const fetchMock = vi.fn();
const emailField = () => screen.getByLabelText('Tu email');
const button = () => screen.getByRole('button', { name: /Elegir hora y pagar/ });

async function fillIn(email = 'ana@example.com') {
  await userEvent.type(emailField(), email);
  for (const box of screen.getAllByRole('checkbox')) await userEvent.click(box);
}

function submit(container: HTMLElement) {
  const form = container.querySelector('form')!;
  form.addEventListener('submit', (e) => e.preventDefault());
  fireEvent.submit(form);
}

describe('BookingForm', () => {
  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
  });

  it('needs a valid email and both checkboxes', async () => {
    render(<BookingForm locale='es' />);
    const [terms, withdrawal] = screen.getAllByRole('checkbox');
    expect(button()).toBeDisabled();
    expect(button()).toHaveAccessibleDescription('Escribe tu email y marca las dos casillas para continuar.');

    await userEvent.click(terms);
    await userEvent.click(withdrawal);
    expect(button()).toBeDisabled();
    await userEvent.type(emailField(), 'ana@example');
    expect(button()).toBeDisabled();
    await userEvent.type(emailField(), '.com');
    expect(button()).toBeEnabled();
    expect(screen.queryByText(/marca las dos casillas/)).not.toBeInTheDocument();

    await userEvent.click(terms);
    expect(button()).toBeDisabled();
  });

  it('opens HubSpot in a new tab with only the email in its URL', async () => {
    const { container } = render(<BookingForm locale='es' />);
    await fillIn();
    const form = container.querySelector('form')!;
    expect(form).toHaveAttribute('action', BOOKING_URL);
    expect(form).toHaveAttribute('target', '_blank');
    expect([...new FormData(form).entries()]).toEqual([['email', 'ana@example.com']]);
  });

  it('records exactly what was accepted, in a shape the server takes', async () => {
    const { container } = render(<BookingForm locale='es' />);
    await fillIn();
    submit(container);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/booking-acceptance');
    expect(init).toMatchObject({ method: 'POST', keepalive: true });
    const body = JSON.parse(init.body);
    expect(bookingAcceptanceSchema.safeParse(body).success).toBe(true);
    expect(body).toMatchObject({ email: 'ana@example.com', locale: 'es', accepted: acceptedTexts('es') });
    const shown = screen.getAllByRole('checkbox').map((box) => box.closest('label')!.textContent);
    expect(shown).toEqual([body.accepted.terms, body.accepted.withdrawal]);
    expect(trackEvent).toHaveBeenCalledWith('reserva_iniciada', { idioma: 'es' });
  });

  it('does not record the same email twice, but retries after a failure', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    const { container } = render(<BookingForm locale='es' />);
    await fillIn();
    submit(container);
    await waitFor(() => expect(log).toHaveBeenCalled());
    submit(container);
    submit(container);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    log.mockRestore();
  });

  it('links the checkbox to the terms and privacy pages', () => {
    render(<BookingForm locale='es' />);
    expect(screen.getByRole('link', { name: 'Términos y condiciones' })).toHaveAttribute('href', '/terminos-y-condiciones');
    expect(screen.getByRole('link', { name: 'Política de privacidad' })).toHaveAttribute('href', '/politica-de-privacidad');
  });
});
