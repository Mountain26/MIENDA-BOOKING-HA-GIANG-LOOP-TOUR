import type { Metadata } from "next";
import { pathFor } from "./i18n";
import { siteOrigin } from "./routes";
import type { Locale } from "./types";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  locale: Locale,
): Metadata {
  return {
    title: { absolute: `${title} | MIENDA` },
    description,
    alternates: {
      canonical: pathFor(path, locale),
      languages: { vi: pathFor(path, "vi"), en: pathFor(path, "en") },
    },
    openGraph: {
      title: `${title} | MIENDA`,
      description,
      url: new URL(pathFor(path, locale), siteOrigin()),
      siteName: "MIENDA",
      locale: locale === "vi" ? "vi_VN" : "en_GB",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "MIENDA — journeys through Ha Giang",
        },
      ],
    },
    robots: { index: false, follow: false },
  };
}
