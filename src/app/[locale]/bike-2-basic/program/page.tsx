import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import ProgramSchedule, { type ProgramDay } from "@/components/ProgramSchedule";
import SubPageHeader from "@/components/SubPageHeader";
import { getCurrentBikeEvent } from "@/lib/events";
import { BCP47, pageMetadata } from "@/lib/seo";

// Refresh hourly so the dates move to the next event without a redeploy.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "program" });
  return pageMetadata({
    locale,
    route: "/bike-2-basic/program",
    title: `Bike 2 Basic · ${t("label")}`,
    description: t("bikeTitle"),
  });
}

export default async function Program({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "program" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  // Dates follow the event calendar, so the program rolls over with it.
  const event = getCurrentBikeEvent();
  const tag = BCP47[locale as Locale];
  function day(offset: number, items: ProgramDay["items"]): ProgramDay {
    const date = new Date(event.start);
    date.setUTCDate(date.getUTCDate() + offset);
    const format = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(tag, { ...options, timeZone: "UTC" }).format(date);
    return {
      heading: format({ weekday: "long" }),
      date: format({ day: "numeric", month: "long" }),
      items,
    };
  }

  const days = [
    day(0, [{ time: "20:00", title: t("eveningMeeting") }]),
    day(1, [
      { time: "09:00", title: t("morningMeeting") },
      { time: "~11:00", title: t("cycling") },
      { time: "18:00", title: t("bbq") },
      { time: "20:00", title: t("campfireSpeaker") },
    ]),
    day(2, [{ time: "11:00", title: t("morningMeeting") }]),
  ];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 sm:px-6">
      <SubPageHeader
        backHref="/bike-2-basic"
        backLabel={tNav("bike")}
        eyebrow={`${t("label")} · ${event.start.getUTCFullYear()}`}
        title={t("bikeTitle")}
      />
      <p className="mb-5 text-center italic text-ink/75">{t("preliminary")}</p>
      <ProgramSchedule days={days} />
    </div>
  );
}
