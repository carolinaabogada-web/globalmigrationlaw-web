import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/contact/route';
import { getResendClient } from '@/lib/resend';
import { getSiteSettings } from '@/sanity/lib/fetch';

vi.mock('@/lib/resend', () => ({ getResendClient: vi.fn() }));
vi.mock('@/sanity/lib/fetch', () => ({ getSiteSettings: vi.fn() }));

const send = vi.fn();
const valid = {
  name: 'Ana <b>',
  email: 'ana@example.com',
  phone: '600000000',
  message: 'Necesito ayuda con mi expediente de residencia.',
  locale: 'es',
};
const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.stubEnv('CONTACT_TO_EMAIL', '');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(getResendClient).mockReturnValue({ emails: { send } } as never);
    vi.mocked(getSiteSettings).mockResolvedValue({ notificationEmail: 'despacho@example.com' } as never);
    send.mockResolvedValue({ error: null });
  });

  it('emails the firm, with the reply going to the client and the HTML escaped', async () => {
    const res = await post(valid);
    expect(res.status).toBe(200);
    const mail = send.mock.calls[0][0];
    expect(mail).toMatchObject({ to: 'despacho@example.com', replyTo: 'ana@example.com' });
    expect(mail.html).toContain('Ana &lt;b&gt;');
    expect(mail.html).not.toContain('<b>');
    expect(mail.html).toContain('600000000');
  });

  it.each([
    ['en', 'New inquiry', 'Message'],
    ['ar', 'استفسار جديد', 'الرسالة'],
  ])('writes the email in %s', async (locale, subject, label) => {
    await post({ ...valid, locale });
    expect(send.mock.calls[0][0].subject).toContain(subject);
    expect(send.mock.calls[0][0].html).toContain(label);
  });

  it('prefers CONTACT_TO_EMAIL and survives Sanity being down', async () => {
    vi.mocked(getSiteSettings).mockRejectedValue(new Error('down'));
    await post(valid);
    expect(send.mock.calls[0][0].to).toBe('carolina.abogada@globalmigrationlaw.es');

    vi.stubEnv('CONTACT_TO_EMAIL', 'otro@example.com');
    await post(valid);
    expect(send.mock.calls[1][0].to).toBe('otro@example.com');
  });

  it('rejects bad input without sending anything', async () => {
    expect((await post('not json')).status).toBe(400);
    expect((await post({ ...valid, email: 'nope' })).status).toBe(422);
    expect(send).not.toHaveBeenCalled();
  });

  it('reports a failed email', async () => {
    send.mockResolvedValue({ error: { message: 'x' } });
    expect((await post(valid)).status).toBe(502);
    send.mockRejectedValue(new Error('x'));
    expect((await post(valid)).status).toBe(500);
  });
});
