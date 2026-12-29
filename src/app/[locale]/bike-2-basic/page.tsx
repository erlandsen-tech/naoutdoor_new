import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import ClickableFlyer from "@/components/ClickableFlyer";
import { routing, type Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { formatEventDates, getCurrentBikeEvent } from "@/lib/events";
import { pageMetadata } from "@/lib/seo";

// Refresh hourly so the dates move to the next event without a redeploy.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) return {};
  const t = await getTranslations({ locale, namespace: "bike" });
  const dates = formatEventDates(getCurrentBikeEvent(), locale as Locale);
  return pageMetadata({
    locale,
    route: "/bike-2-basic",
    title: "Bike 2 Basic",
    description: `Trysil · ${dates}. ${t("programCard.body")}`,
  });
}

export default async function Bike2Basic({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const [t, tEvents] = await Promise.all([
    getTranslations({ locale, namespace: "bike" }),
    getTranslations({ locale, namespace: "events" }),
  ]);
  const bike = getCurrentBikeEvent();
  const dates = formatEventDates(bike, locale as Locale);
  const heroAlt = `Bike 2 Basic · ${dates} · Trysil`;

  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "clamp(340px, 52svh, 520px)" }}
      >
        <Image
          src={bike.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(31,22,17,0.2) 0%, rgba(31,22,17,0.25) 40%, rgba(31,22,17,0.88) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-8 z-10 px-6 text-center text-cream md:bottom-14">
          <div
            className="label mb-3"
            style={{ fontSize: "11px", letterSpacing: "0.3em", opacity: 0.9 }}
          >
            {tEvents("summer")} · Trysil · {dates}
          </div>
          <h1
            className="display"
            style={{
              fontSize: "var(--fs-display-l)",
              lineHeight: "0.95",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Bike 2 Basic
          </h1>
          <p
            className="mx-auto mt-3 max-w-lg italic opacity-95"
            style={{
              fontFamily: "var(--font-fraunces), serif",
              fontSize: "var(--fs-body)",
              lineHeight: "1.5",
            }}
          >
            {t("heroTagline")}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          <SubPageCard
            href="/bike-2-basic/program"
            eyebrow={t("programCard.eyebrow")}
            title={t("programCard.title")}
            body={t("programCard.body")}
            openLabel={t("openCta")}
          />
          <SubPageCard
            href="/bike-2-basic/bike-trail-map"
            eyebrow={t("trailMapCard.eyebrow")}
            title={t("trailMapCard.title")}
            body={t("trailMapCard.body")}
            openLabel={t("openCta")}
          />
          <SubPageCard
            href="/bike-2-basic/hiking-map"
            eyebrow={t("hikingMapCard.eyebrow")}
            title={t("hikingMapCard.title")}
            body={t("hikingMapCard.body")}
            openLabel={t("openCta")}
          />
        </div>

        <div className="mt-10 md:mt-14">
          <ClickableFlyer
            src={bike.heroImage}
            alt={heroAlt}
            maxWidth="680px"
          />
        </div>
      </section>
    </div>
  );
}

function SubPageCard({
  href,
  eyebrow,
  title,
  body,
  openLabel,
}: {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  openLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-[12px] border border-espresso/10 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-espresso/30 hover:shadow-[var(--shadow-card)]"
    >
      <div
        className="label text-sunset-deep"
        style={{ fontSize: "10px", letterSpacing: "0.22em", marginBottom: "6px" }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-title)",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          lineHeight: "1.1",
        }}
      >
        {title}
      </div>
      <p
        className="mt-2 italic text-ink/70"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontSize: "var(--fs-body-s)",
          lineHeight: "1.5",
        }}
      >
        {body}
      </p>
      <div
        className="label mt-4 flex items-center gap-2 text-espresso transition-transform group-hover:gap-3"
        style={{ fontSize: "11px", letterSpacing: "0.18em" }}
      >
        <span>{openLabel}</span>
        <span aria-hidden>→</span>
      </div>
    </Link>
  );
}