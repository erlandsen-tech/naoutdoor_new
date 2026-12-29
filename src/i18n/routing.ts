import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "nb", "sv", "da", "nl", "de", "fr", "fi"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // hreflang lives in the page metadata and the sitemap (src/lib/seo.ts). The
  // middleware header would add a second, conflicting set built from the host.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
