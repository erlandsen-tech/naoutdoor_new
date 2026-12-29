import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import {
  formatEventDates,
  getUpcomingEvents,
  type EventInstance,
} from "@/lib/events";
import { pageMetadata } from "@/lib/seo";

// Revalidate hourly so the "next up" event stays accurate as dates roll over
// without needing a redeploy.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, route: "" });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const [t, tNav, tEvents, tSki, tBike] = await Promise.all([
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "events" }),
    getTranslations({ locale, namespace: "ski" }),
    getTranslations({ locale, namespace: "bike" }),
  ]);

  const { primary, secondary } = getUpcomingEvents();
  const cardText = (event: EventInstance) => ({
    dates: formatEventDates(event, locale as Locale),
    season: tEvents(event.kind === "ski" ? "winter" : "summer"),
    subtitle:
      event.kind === "ski" ? tSki("heroTagline") : tBike("heroTagline"),
    cta: tEvents(event.kind === "ski" ? "skiCta" : "bikeCta"),
  });

  return (
    <div className="flex flex-1 flex-col">
      {/* ── Hero ───────────────────────────────────────────────
       *  Background swaps to the next-up event's season. The typographic
       *  "Nature & Recovery" lockup stays as the evergreen brand signature;
       *  the bottom strip shows what's coming next with its dates.
       * ──────────────────────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "clamp(540px, 74svh, 820px)" }}
      >
        <Image
          src={primary.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: primary.heroFocal }}
        />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "linear-gradient(180deg, rgba(31,22,17,0.55) 0%, rgba(31,22,17,0) 28%, rgba(31,22,17,0) 50%, rgba(31,22,17,0.92) 100%)",
          }}
        />

        {/* Top strip */}
        <div
          className="relative z-10 flex justify-center"
          style={{ paddingTop: "clamp(36px, 7vw, 72px)" }}
        >
          <span
            className="label inline-block border-y border-cream/80 px-3 text-cream"
            style={{
              fontSize: "clamp(10px, 0.7vw + 0.4rem, 12px)",
              letterSpacing: "0.24em",
              lineHeight: "1.6",
              paddingTop: "4px",
              paddingBottom: "4px",
            }}
          >
            {t("heroEyebrow")}
          </span>
        </div>

        {/* Bottom lockup */}
        <div className="absolute inset-x-0 bottom-8 z-10 px-6 text-center text-cream sm:bottom-12 md:bottom-16">
          <div
            className="label mb-2 opacity-90"
            style={{
              fontSize: "clamp(10px, 0.8vw + 0.3rem, 13px)",
              letterSpacing: "0.28em",
            }}
          >
            {t("heroIntro")}
          </div>
          <h1
            className="display-italic"
            style={{
              fontSize: "var(--fs-display-xl)",
              lineHeight: "0.92",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            {t("heroNature")}
          </h1>
          <h2
            className="display"
            style={{
              fontSize: "var(--fs-display-xl)",
              lineHeight: "0.92",
              letterSpacing: "-0.03em",
              margin: "2px 0 20px",
            }}
          >
            {t("heroAndRecovery")}
          </h2>
          <NextUpStrip
            title={primary.title}
            dates={formatEventDates(primary, locale as Locale)}
            nextLabel={t("nextUp")}
          />
        </div>
      </section>

      {/* ── Event cards — primary (next) first, secondary second, practical info third ─ */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-7 sm:px-6 md:pt-12">
        <h2 className="visually-hidden">{t("eventsSectionHidden")}</h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          <EventCard
            event={primary}
            text={cardText(primary)}
            nextUpLabel={t("nextUp")}
          />
          <EventCard event={secondary} text={cardText(secondary)} />
          <PracticalCard
            eyebrow={t("practicalEyebrow")}
            title={t("practicalTitle")}
            subtitle={t("practicalSubtitle")}
            cta={t("practicalCta")}
          />
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────────── */}
      <section className="mx-auto mt-10 w-full max-w-2xl px-6 text-center md:mt-16">
        <div
          className="label mb-3 text-sunset-deep"
          style={{ fontSize: "11px", letterSpacing: "0.28em" }}
        >
          {t("aboutEyebrow")}
        </div>
        <p
          className="mx-auto max-w-xl text-ink"
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontSize: "var(--fs-body-l)",
            lineHeight: "1.55",
          }}
        >
          {t("about")}
        </p>
        <p
          className="mx-auto mt-4 max-w-lg italic text-ink/70"
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontSize: "var(--fs-body-s)",
            lineHeight: "1.55",
          }}
        >
          {t("aboutTail")}
        </p>
      </section>

      {/* ── CTA row ───────────────────────────────────────────── */}
      <section className="mx-auto mt-8 w-full max-w-md px-4 md:mt-12 md:max-w-lg">
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/readings"
            className="label flex items-center justify-center rounded-[10px] border-[1.5px] border-espresso px-4 py-4 text-espresso transition-colors hover:bg-espresso hover:text-cream"
            style={{ fontSize: "13px", letterSpacing: "0.18em" }}
          >
            {tNav("readings")}
          </Link>
          <Link
            href="/donations"
            className="label flex items-center justify-center rounded-[10px] bg-espresso px-4 py-4 text-cream transition-all hover:bg-[#2d1f15] hover:shadow-lg"
            style={{ fontSize: "13px", letterSpacing: "0.18em" }}
          >
            {tNav("donate")}
          </Link>
        </div>
      </section>
    </div>
  );
}

function NextUpStrip({
  title,
  dates,
  nextLabel,
}: {
  title: string;
  dates: string;
  nextLabel: string;
}) {
  return (
    <div
      className="label opacity-95"
      style={{
        fontSize: "clamp(10px, 0.7vw + 0.4rem, 12px)",
        letterSpacing: "0.22em",
      }}
    >
      ─── {nextLabel}:&nbsp;{title}&nbsp;·&nbsp;{dates}&nbsp;───
    </div>
  );
}

function PracticalCard({
  eyebrow,
  title,
  subtitle,
  cta,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
}) {
  return (
    <Link
      href="/practical"
      className="group relative block overflow-hidden rounded-xl text-cream shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 hover:shadow-xl"
      style={{
        background:
          "linear-gradient(135deg, #2D2017 0%, #4F3424 55%, #8B5A2B 100%)",
        padding: "22px 20px 20px",
      }}
    >
      <div
        className="label opacity-80"
        style={{
          fontSize: "11px",
          letterSpacing: "0.3em",
          marginBottom: "4px",
        }}
      >
        {eyebrow}
      </div>
      <div
        className="display pt-4 md:pt-6"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-display-m)",
          lineHeight: "1",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </div>
      <div
        className="mt-2 italic opacity-85"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-body-s)",
          lineHeight: "1.4",
        }}
      >
        {subtitle}
      </div>
      <div
        className="label mt-4 flex items-center gap-2 transition-transform group-hover:gap-3"
        style={{ fontSize: "12px", letterSpacing: "0.14em" }}
      >
        <span>{cta}</span>
        <span aria-hidden>→</span>
      </div>
    </Link>
  );
}

function EventCard({
  event,
  text,
  nextUpLabel,
}: {
  event: EventInstance;
  text: { dates: string; season: string; subtitle: string; cta: string };
  /** set on the next upcoming event only */
  nextUpLabel?: string;
}) {
  return (
    <Link
      href={event.href}
      className="group relative block overflow-hidden rounded-xl text-cream shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 hover:shadow-xl"
      style={{ background: event.gradient, padding: "22px 20px 20px" }}
    >
      <div className="label flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span
          className="opacity-80"
          style={{ fontSize: "11px", letterSpacing: "0.2em" }}
        >
          {nextUpLabel ? `${nextUpLabel} · ` : ""}
          {text.season} · {event.location}
        </span>
        <span
          style={{
            color: event.metaColor,
            fontSize: "11px",
            letterSpacing: "0.12em",
          }}
        >
          {text.dates}
        </span>
      </div>
      <div
        className="display pt-4 md:pt-6"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-display-m)",
          lineHeight: "1",
          letterSpacing: "-0.02em",
        }}
      >
        {event.title}
      </div>
      <div
        className="mt-2 italic opacity-85"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-body-s)",
          lineHeight: "1.4",
        }}
      >
        {text.subtitle}
      </div>
      <div
        className="label mt-4 flex items-center gap-2 transition-transform group-hover:gap-3"
        style={{ fontSize: "12px", letterSpacing: "0.14em" }}
      >
        <span>{text.cta}</span>
        <span aria-hidden>→</span>
      </div>
    </Link>
  );
}
