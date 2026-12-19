import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/booking-acceptance/route';
import { acceptedTexts } from '@/lib/bookingAcceptance';
import { LEGAL_UPDATED } from '@/lib/legal';
import { getResendClient } from '@/lib/resend';
import { getLegalPage, getSiteSettings } from '@/sanity/lib/fetch';
import { getWriteClient } from '@/sanity/lib/writeClient';

vi.mock('@/lib/resend', () => ({ getResendClient: vi.fn() }));
vi.mock('@/sanity/lib/fetch', () => ({ getSiteSettings: vi.fn(), getLegalPage: vi.fn() }));
vi.mock('@/sanity/lib/writeClient', () => ({ getWriteClient: vi.fn() }));

const send = vi.fn();
const create = vi.fn();
const count = vi.fn();

const body = (locale: 'es' | 'en' | 'ar' = 'es') => ({
  email: 'ana@example.com',
  locale,
  acceptedAt: '2020-01-01T00:00:00.000Z',
  timeZone: 'America/Bogota',
  page: 'https://www.globalmigrationlaw.es/',
  accepted: acceptedTexts(locale),
});
const post = (payload: unknown, headers: Record<string, string> = {}) =>
  POST(
    new Request('https://www.globalmigrationlaw.es/api/booking-acceptance', {
      method: 'POST',
      headers: {
        host: 'www.globalmigrationlaw.es',
        origin: 'https://www.globalmigrationlaw.es',
        'x-forwarded-for': '203.0.113.7, 10.0.0.1',
        'user-agent': 'Test <b>',
        ...headers,
      },
      body: typeof payload === 'string' ? payload : JSON.stringify(payload),
    }),
  );
const mailTo = (to: string) => send.mock.calls.map(([mail]) => mail).find((mail) => mail.to === to);

describe('POST /api/booking-acceptance', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubEnv('CONTACT_TO_EMAIL', 'despacho@example.com');
    vi.mocked(getSiteSettings).mockResolvedValue(null);
    vi.mocked(getLegalPage).mockResolvedValue(null);
    vi.mocked(getResendClient).mockReturnValue({ emails: { send } } as never);
    vi.mocked(getWriteClient).mockReturnValue({ create, fetch: count } as never);
    send.mockReset().mockResolvedValue({ error: null });
    create.mockReset().mockResolvedValue({});
    count.mockReset().mockResolvedValue({ byEmail: 0, byIp: 0 });
  });

  it('saves a private record with the server time, the IP, the texts and the terms', async () => {
    const res = await post(body());
    expect(await res.json()).toEqual({ ok: true, saved: true, firmEmail: true, clientEmail: true });
    const record = create.mock.calls[0][0];
    expect(record._id).toMatch(/^acceptance\.[\da-f-]{36}$/);
    expect(record).toMatchObject({
      _type: 'bookingAcceptance',
      email: 'ana@example.com',
      ip: '203.0.113.7',
      browserTime: '2020-01-01T00:00:00.000Z',
      acceptedTerms: 'He leído y acepto los Términos y condiciones y la Política de privacidad.',
      termsVersion: LEGAL_UPDATED,
      privacyVersion: LEGAL_UPDATED,
    });
    expect(Math.abs(Date.parse(record.acceptedAt) - Date.now())).toBeLessThan(5000);
    expect(record.price).toContain('100,00 €');
    expect(record.termsText).toContain('Derecho de desistimiento');
  });

  it('emails the firm and sends the client a copy with the full terms', async () => {
    await post(body());
    const texts = acceptedTexts('es');
    const firm = mailTo('despacho@example.com');
    expect(firm.replyTo).toBe('ana@example.com');
    expect(firm.html).toContain(texts.terms);
    expect(firm.html).toContain(texts.withdrawal);
    expect(firm.html).toContain('203.0.113.7');
    expect(firm.html).toContain('Test &lt;b&gt;');
    expect(firm.html).not.toContain('única prueba');

    const client = mailTo('ana@example.com');
    expect(client.replyTo).toBe('carolina.abogada@globalmigrationlaw.es');
    expect(client.html).toContain(texts.withdrawal);
    expect(client.html).toContain('no confirma la cita');
    expect(client.html).toContain('Modelo de formulario de desistimiento');
    expect(client.html).not.toContain('203.0.113.7');
    expect(client.html).toContain('carolina-diaz-c?email=ana%40example.com');
    // Every tag of the terms carries its style: email clients drop <style>.
    expect(client.html).not.toMatch(/<(h3|li|blockquote)>/);
  });

  it.each([
    ['en', 'Copy of the conditions', 'dir="ltr"'],
    ['ar', 'نسخة من الشروط', 'dir="rtl"'],
  ] as const)('writes the client copy in %s', async (locale, subject, dir) => {
    await post(body(locale));
    expect(mailTo('ana@example.com').subject).toContain(subject);
    expect(mailTo('ana@example.com').html).toContain(dir);
    expect(mailTo('despacho@example.com').subject).toContain('Condiciones aceptadas');
  });

  it('shows the logo from Sanity, or the name when there is none', async () => {
    await post(body());
    expect(mailTo('ana@example.com').html).not.toContain('<img');
    send.mockClear();
    vi.mocked(getSiteSettings).mockResolvedValue({
      logoFooter: { _type: 'image', asset: { _type: 'reference', _ref: 'image-abc123-2587x773-png' } },
    } as never);
    await post(body());
    expect(mailTo('ana@example.com').html).toMatch(/<img src="https:\/\/cdn\.sanity\.io[^"]+w=440/);
  });

  it('warns the firm when the record could not be saved', async () => {
    create.mockRejectedValue(new Error('down'));
    count.mockRejectedValue(new Error('down'));
    const res = await post(body());
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, saved: false });
    expect(mailTo('despacho@example.com').html).toContain('única prueba');
  });

  it('keeps the record when the emails fail, and reports it when nothing worked', async () => {
    send.mockResolvedValue({ error: { message: 'x' } });
    expect(await (await post(body())).json()).toEqual({ ok: true, saved: true, firmEmail: false, clientEmail: false });
    create.mockRejectedValue(new Error('down'));
    expect((await post(body())).status).toBe(500);
  });

  it('rejects other sites, bad data and texts that are not ours', async () => {
    expect((await post(body(), { origin: 'https://evil.example' })).status).toBe(403);
    expect((await post('not json')).status).toBe(422);
    expect((await post({ ...body(), email: 'nope' })).status).toBe(422);
    expect((await post({ ...body(), accepted: { ...acceptedTexts('es'), terms: 'Otra cosa' } })).status).toBe(409);
    expect(create).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it.each([
    { byEmail: 5, byIp: 0 },
    { byEmail: 0, byIp: 10 },
  ])('stops repeated requests: %o', async (counts) => {
    count.mockResolvedValue(counts);
    expect((await post(body())).status).toBe(429);
    expect(send).not.toHaveBeenCalled();
  });
});
