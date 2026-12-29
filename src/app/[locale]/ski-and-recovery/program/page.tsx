import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import ClickableFlyer from "@/components/ClickableFlyer";
import ProgramSchedule, { type ProgramDay } from "@/components/ProgramSchedule";
import SubPageHeader from "@/components/SubPageHeader";
import { BCP47, pageMetadata } from "@/lib/seo";

const EMAIL = "mail@naoutdoor.org";
const CHURCH = "Filadelfiakirken, Liavegen 7";

// This text mirrors the poster in public/sr-program-2027.png. Update the
// schedule, the start date and the poster together each year.
const START = Date.UTC(2027, 2, 8);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, tSki] = await Promise.all([
    getTranslations({ locale, namespace: "program" }),
    getTranslations({ locale, namespace: "ski" }),
  ]);
  return pageMetadata({
    locale,
    route: "/ski-and-recovery/program",
    title: t("skiTitle"),
    description: `${tSki("heroEyebrow")}. ${tSki("programCard.body")}`,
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

  const tag = BCP47[locale as Locale];
  function day(offset: number, items: ProgramDay["items"]): ProgramDay {
    const date = new Date(START + offset * 24 * 60 * 60 * 1000);
    const format = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(tag, { ...options, timeZone: "UTC" }).format(date);
    return {
      heading: format({ weekday: "long" }),
      date: format({ day: "numeric", month: "long" }),
      items,
    };
  }
  const theme = (name: string) => t("theme", { theme: name });

  const days: ProgramDay[] = [
    {
      heading: t("everyDay"),
      items: [
        {
          time: "11:00",
          title: t("lunchMeeting"),
          details: [t("lunchPlace"), theme("SPAD")],
        },
      ],
    },
    day(0, [
      {
        time: "19:00",
        title: t("naMeeting"),
        details: [CHURCH, theme(t("themeWelcome"))],
      },
    ]),
    day(1, [
      {
        time: "18:00",
        title: t("sauna"),
        details: [
          "Trysil Elva Camping",
          t("price"),
          <span key="booking">
            {t("booking")}{" "}
            <a className="underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </span>,
        ],
      },
    ]),
    day(2, [
      {
        time: "19:00",
        title: t("naMeeting"),
        details: [CHURCH, theme(t("themeBasicText"))],
      },
    ]),
    day(3, [
      {
        time: "20:00",
        title: t("campfire"),
        details: ["Trysil Golf", theme(t("themeSpirituality"))],
      },
    ]),
    day(4, [{ time: "19:00", title: t("naMeeting"), details: [CHURCH] }]),
    day(5, [
      { time: "13:00", title: t("bbqLunch"), details: [t("t3Place")] },
      { time: "19:00", title: t("naMeeting"), details: [CHURCH] },
    ]),
  ];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 sm:px-6">
      <SubPageHeader
        backHref="/ski-and-recovery"
        backLabel={tNav("ski")}
        eyebrow={`${t("label")} · 2027`}
        title={t("skiTitle")}
      />
      <ProgramSchedule days={days} />
      <ClickableFlyer
        src="/sr-program-2027.png"
        alt={`${t("poster")} · Ski & Recovery 2027`}
        maxWidth="680px"
        width={826}
        height={1144}
      />
    </div>
  );
}
