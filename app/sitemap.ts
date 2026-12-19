import type { MetadataRoute } from "next";
import { SITE_URL, languageAlternates } from "@/lib/seo";
import { LEGAL_SLUGS } from "@/lib/legal";
import { BOOKING_PATH } from "@/lib/booking";

const PATHS = [
  "",
  "/especialidades",
  "/equipo",
  "/quienes-somos",
  BOOKING_PATH,
  ...LEGAL_SLUGS.map((slug) => `/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    alternates: {
      languages: languageAlternates(path),
    },
  }));
}
