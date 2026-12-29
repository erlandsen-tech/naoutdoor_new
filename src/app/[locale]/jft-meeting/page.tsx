import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import ReadingFooter from "@/components/ReadingFooter";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, tReadings] = await Promise.all([
    getTranslations({ locale, namespace: "meetings" }),
    getTranslations({ locale, namespace: "readings" }),
  ]);
  return pageMetadata({
    locale,
    route: "/jft-meeting",
    title: t("jft.title"),
    description: tReadings("jftBody"),
  });
}

export default async function MeetingFormat({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "meetings" });

  return (
    <>
      <div>
        <div className="pam" id="pam-jft-meeting">
          <div className="box-pam">
            <h1>{t("jft.title")}</h1>
            <p
              dangerouslySetInnerHTML={{
                __html: t.raw("jft.body") as string,
              }}
            />
          </div>
        </div>
      </div>
      <ReadingFooter />
    </>
  );
}
