import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { urlForImage } from '@/sanity/lib/image';
import { t, buildWhatsAppLink } from '@/lib/utils';
import { BOOKING_PATH } from '@/lib/booking';
import { BOOKING_STRINGS } from '@/components/booking/strings';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { WelcomePopup } from '@/components/layout/WelcomePopup';
import { CookieConsent } from '@/components/consent/CookieConsent';
import { EventTracker } from '@/components/analytics/EventTracker';

/**
 * Site chrome shared by the [locale] layout and the root 404 page:
 * theme, header, footer, WhatsApp button, welcome popup and the
 * consent-gated analytics. The root 404 can't live under [locale] (the
 * [locale] loading boundary would turn it into a 200 soft 404), so it
 * renders this shell itself.
 */
export async function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const [messages, settings] = await Promise.all([
    getMessages(),
    getSiteSettings(),
  ]);

  const theme = settings?.theme;
  const themeStyle = theme
    ? `:root{--color-primary:${theme.primary};--color-primary-dark:${theme.primaryDark};--color-accent:${theme.accent};--color-accent-soft:${theme.accentSoft};--color-bg:${theme.bg};--color-bg-alt:${theme.bgAlt};--color-card-bg:${theme.cardBg};--color-text:${theme.text};--color-text-muted:${theme.textMuted};--color-text-soft:${theme.textSoft};--color-border:${theme.border};}`
    : null;

  const navItems = settings
    ? [
        { href: '/', label: t(settings.navHome, locale) || 'Home' },
        {
          href: '/especialidades',
          label: t(settings.navSpecialties, locale) || 'Specialties',
        },
        {
          href: '/quienes-somos',
          label: t(settings.navAbout, locale) || 'About Us',
        },
        { href: '/equipo', label: t(settings.navTeam, locale) || 'Our Team' },
      ]
    : [];

  const waLink = settings
    ? buildWhatsAppLink(
        settings.whatsappNumber,
        locale,
        settings.whatsappDefaultMessage,
      )
    : '#';

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {themeStyle ? (
        <style dangerouslySetInnerHTML={{ __html: themeStyle }} />
      ) : null}
      <div className='flex min-h-screen flex-col bg-bg text-ink'>
        <Header
          locale={locale}
          navItems={navItems}
          logoHeaderUrl={urlForImage(settings?.logoHeader)?.width(520).url()}
          logoIconUrl={urlForImage(settings?.logoIcon)?.width(92).url()}
        />
        <main className='flex-1'>{children}</main>
        <Footer
          locale={locale}
          navItems={[...navItems, { href: BOOKING_PATH, label: BOOKING_STRINGS[locale].navLabel }]}
          logoFooterUrl={urlForImage(settings?.logoFooter)?.width(680).url()}
          copyright={t(settings?.footerCopyright, locale)}
          tagline={t(settings?.footerTagline, locale)}
        />
      </div>
      <WhatsAppFloat href={waLink} />
      <WelcomePopup
        enabled={Boolean(settings?.popupEnabled)}
        kicker={t(settings?.popupKicker, locale)}
        title={t(settings?.popupTitle, locale)}
        body={t(settings?.popupBody, locale)}
        buttonText={t(settings?.popupButton, locale)}
        waLink={waLink}
      />
      {/* Analytics/ad scripts load from here, only after consent. */}
      <CookieConsent />
      <EventTracker />
    </NextIntlClientProvider>
  );
}
