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
    route: "/speaker-meeting",
    title: t("speaker.title"),
    description: tReadings("speakerBody"),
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
        <div className="pam" id="pam-speaker">
          <div className="box-pam">
            <h1>{t("speaker.title")}</h1>
            <p
              dangerouslySetInnerHTML={{
                __html: t.raw("speaker.body") as string,
              }}
            />
          </div>
        </div>
      </div>
      <ReadingFooter />
    </>
  );
}
