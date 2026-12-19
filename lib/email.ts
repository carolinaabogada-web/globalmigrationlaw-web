import { getSiteSettings } from '@/sanity/lib/fetch';

const FALLBACK_NOTIFICATION_EMAIL = 'carolina.abogada@globalmigrationlaw.es';

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getSenderEmail() {
  return process.env.CONTACT_FROM_EMAIL || 'Global Migration Law <onboarding@resend.dev>';
}

/** Where the firm gets its notices: the env override, the address in Sanity or the fixed one. */
export async function getNotificationEmail() {
  if (process.env.CONTACT_TO_EMAIL) return process.env.CONTACT_TO_EMAIL;
  try {
    const settings = await getSiteSettings();
    return settings?.notificationEmail || FALLBACK_NOTIFICATION_EMAIL;
  } catch {
    // Sanity not configured yet — fall back to the hardcoded address.
    return FALLBACK_NOTIFICATION_EMAIL;
  }
}
