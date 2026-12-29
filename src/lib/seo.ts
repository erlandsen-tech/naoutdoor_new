import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";

export const SITE_URL = "https://naoutdoor.org";

/** Region-qualified tags for hreflang, og:locale and date formatting. */
export const BCP47: Record<Locale, string> = {
  en: "en",
  nb: "nb-NO",
  sv: "sv-SE",
  da: "da-DK",
  nl: "nl-NL",
  de: "de-DE",
  fr: "fr-FR",
  fi: "fi-FI",
};

// Per-page openGraph replaces the inherited one, so the generated preview image
// (src/app/opengraph-image.tsx) has to be named here.
const PREVIEW_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "NA Outdoor — Nature & Recovery · Trysil, Norway",
};

/** Absolute URL for a default-locale route ("" is home). */
export function buildUrl(locale: Locale, route: string): string {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${SITE_URL}${prefix}${route}`;
}

export function alternatesFor(route: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      routing.locales.map((l) => [BCP47[l], buildUrl(l, route)]),
    ),
    "x-default": buildUrl(routing.defaultLocale, route),
  };
}

/**
 * Metadata for one page. Every page must call this with its own route, or
 * search engines treat it as a copy of another page. Without a title it falls
 * back to the site defaults (used by the home page).
 */
export async function pageMetadata({
  locale: rawLocale,
  route,
  title,
  description,
}: {
  locale: string;
  route: string;
  title?: string;
  description?: string;
}): Promise<Metadata> {
  if (!routing.locales.includes(rawLocale as Locale)) return {};
  const locale = rawLocale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  const url = buildUrl(locale, route);
  const ogTitle = title ? t("titleTemplate").replace("%s", title) : t("ogTitle");
  const ogDescription = description ?? t("ogDescription");

  return {
    ...(title ? { title } : {}),
    description: description ?? t("description"),
    alternates: { canonical: url, languages: alternatesFor(route) },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: "NA Outdoor",
      type: "website",
      images: [PREVIEW_IMAGE],
      locale: BCP47[locale].replace("-", "_"),
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => BCP47[l].replace("-", "_")),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [PREVIEW_IMAGE],
    },
  };
}
