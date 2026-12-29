import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import Layout from "@/components/Layout";
import HtmlLangSetter from "@/components/HtmlLangSetter";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) return {};

  // Title defaults only. Canonical, hreflang and Open Graph are per page: see
  // pageMetadata() in src/lib/seo.ts.
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: {
      default: t("defaultTitle"),
      template: t("titleTemplate"),
    },
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }
  setRequestLocale(locale);

  // Load the full message bundle for this locale. Providing `locale` + `messages`
  // explicitly means the client provider updates on client-side nav between
  // locales — without the props it caches the initial server-resolved locale
  // and never refreshes, which is why nav and switcher reverted to the old
  // locale when clicking around.
  // Long-form texts are only rendered on the server, so they stay out of the
  // client bundle.
  const messages = Object.fromEntries(
    Object.entries(await getMessages()).filter(
      ([namespace]) => namespace !== "pamphlets" && namespace !== "meetings",
    ),
  );

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLangSetter locale={locale} />
      <Layout>{children}</Layout>
    </NextIntlClientProvider>
  );
}
