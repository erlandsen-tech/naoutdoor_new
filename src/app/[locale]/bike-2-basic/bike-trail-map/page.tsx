import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import ClickableFlyer from "@/components/ClickableFlyer";
import SubPageHeader from "@/components/SubPageHeader";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bike" });
  return pageMetadata({
    locale,
    route: "/bike-2-basic/bike-trail-map",
    title: t("trailMapCard.title"),
    description: t("trailMapCard.body"),
  });
}

export default async function MapPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "bike" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 sm:px-6">
      <SubPageHeader
        backHref="/bike-2-basic"
        backLabel={tNav("bike")}
        eyebrow={`Trysil · ${t("trailMapCard.eyebrow")}`}
        title={t("trailMapCard.title")}
      />
      <ClickableFlyer
        src="/img/sykkelkart.png"
        alt={t("trailMapCard.title")}
        maxWidth="100%"
        width={1379}
        height={1167}
        priority
      />
    </div>
  );
}
