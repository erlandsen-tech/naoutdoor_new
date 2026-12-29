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
  const t = await getTranslations({ locale, namespace: "ski" });
  return pageMetadata({
    locale,
    route: "/ski-and-recovery/ski-trail-map",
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
    getTranslations({ locale, namespace: "ski" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 sm:px-6">
      <SubPageHeader
        backHref="/ski-and-recovery"
        backLabel={tNav("ski")}
        eyebrow={`Trysil · ${t("trailMapCard.eyebrow")}`}
        title={t("trailMapCard.title")}
      />
      <ClickableFlyer
        src="/img/skibakke.jpg"
        alt={t("trailMapCard.title")}
        maxWidth="100%"
        width={1920}
        height={1400}
        priority
      />
    </div>
  );
}
