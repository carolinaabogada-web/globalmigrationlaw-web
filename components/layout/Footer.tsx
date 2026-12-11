import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { CookieSettingsLink } from "@/components/consent/CookieConsent";
import { CONSENT_STRINGS } from "@/components/consent/strings";
import { COMPANY } from "@/lib/company";
import { LEGAL_SLUGS, getLegalStrings } from "@/lib/legal";
import type { NavItem } from "./types";

const SMALL_LINK = "text-[#B9C0CE] no-underline hover:text-bg";

export function Footer({
  locale = "es",
  navItems,
  logoFooterUrl,
  copyright,
  tagline,
}: {
  locale?: Locale;
  navItems: NavItem[];
  logoFooterUrl?: string;
  copyright?: string;
  tagline?: string;
}) {
  const legal = getLegalStrings(locale);

  return (
    <footer className="mt-5 bg-primary-dark px-5 py-10 lg:px-12 lg:py-14">
      <Container width="site" className="flex flex-col gap-9">
        <div className="flex flex-wrap items-center justify-between gap-6">
          {logoFooterUrl ? (
            <Image
              src={logoFooterUrl}
              alt="Global Migration Law"
              width={340}
              height={110}
              className="h-[70px] w-auto max-w-[220px] object-contain brightness-0 invert opacity-90 lg:h-[100px] lg:max-w-[320px]"
            />
          ) : (
            <span className="font-serif text-xl text-bg">Global Migration Law</span>
          )}
          <nav className="flex flex-wrap items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#B9C0CE] no-underline hover:text-bg"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="h-px bg-white/10" />
        <div className="flex flex-col gap-4 text-[13px] leading-relaxed text-[#9AA3B8]">
          <address className="not-italic">
            <span className="font-semibold text-[#C9CFDB]">{COMPANY.legalName}</span>
            {" · "}CIF {COMPANY.cif}
            {" · "}
            <span dir="ltr">{COMPANY.address}</span>
            <br />
            <a href={`mailto:${COMPANY.email}`} className={SMALL_LINK}>
              {COMPANY.email}
            </a>
            {" · "}
            <a href={COMPANY.phoneHref} className={`${SMALL_LINK} whitespace-nowrap`} dir="ltr">
              {COMPANY.phone}
            </a>
          </address>
          <nav
            aria-label={legal.links["aviso-legal"]}
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {LEGAL_SLUGS.map((slug) => (
              <Link key={slug} href={`/${slug}`} className={SMALL_LINK}>
                {legal.links[slug]}
              </Link>
            ))}
            <CookieSettingsLink
              label={CONSENT_STRINGS[locale].footerLink}
              className={`${SMALL_LINK} cursor-pointer underline-offset-2 hover:underline`}
            />
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-3 text-[12.5px] text-[#7C86A0]">
          <span>{copyright}</span>
          <span>{tagline}</span>
        </div>
      </Container>
    </footer>
  );
}
