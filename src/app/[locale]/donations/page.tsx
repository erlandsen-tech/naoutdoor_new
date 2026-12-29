import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import CopyButton from "@/components/CopyButton";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "donate" });
  return pageMetadata({
    locale,
    route: "/donations",
    title: t("title"),
    description: t("quote"),
  });
}

export default async function DonationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "donate" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  return (
    <div className="flex flex-1 flex-col">
      {/* ── Header band ────────────────────────────── */}
      <section
        className="relative w-full bg-espresso text-cream"
        style={{
          padding: "clamp(40px, 7vw, 80px) clamp(22px, 5vw, 60px) clamp(30px, 5vw, 56px)",
        }}
      >
        <div className="mx-auto max-w-3xl">
          <div
            className="label text-cream/70"
            style={{ fontSize: "11px", letterSpacing: "0.28em", marginBottom: "8px" }}
          >
            {t("eyebrow")}
          </div>
          <h1
            className="display"
            style={{
              fontSize: "var(--fs-display-l)",
              lineHeight: "0.98",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            {t("title")}.
          </h1>
          <p
            className="mt-3 max-w-xl italic text-cream/90"
            style={{
              fontFamily: "var(--font-fraunces), serif",
              fontSize: "var(--fs-body)",
              lineHeight: "1.5",
            }}
          >
            {t("quote")}
          </p>
        </div>
      </section>

      <div
        className="mx-auto w-full max-w-3xl"
        style={{ padding: "clamp(20px, 3vw, 32px) clamp(16px, 3vw, 24px) 0" }}
      >
        {/* ── Vipps hero ───────────────────────────── */}
        <article
          className="rounded-[14px] text-white shadow-[var(--shadow-vipps)]"
          style={{
            background: "linear-gradient(135deg, #FF5B24 0%, #E04A15 100%)",
            padding: "22px 22px 26px",
          }}
        >
          <div className="flex items-center justify-between">
            <div
              className="label opacity-95"
              style={{ fontSize: "11px", letterSpacing: "0.2em" }}
            >
              {t("fastest")}
            </div>
            <Image
              src="/design/pay-with-vipps.png"
              alt="Vipps"
              width={100}
              height={28}
              className="h-7 w-auto"
            />
          </div>

          <div
            className="mt-5 italic opacity-90"
            style={{
              fontFamily: "var(--font-fraunces), serif",
              fontSize: "var(--fs-body)",
              marginBottom: "4px",
            }}
          >
            {t("sendTo")}
          </div>
          <div
            className="label"
            style={{
              fontSize: "clamp(44px, 10vw, 72px)",
              fontWeight: 700,
              letterSpacing: "0.08em",
              lineHeight: 1,
            }}
          >
            520065
          </div>

          <CopyButton value="520065" label={t("tapToCopy")} dark />

          <div
            className="mt-4 italic opacity-95"
            style={{
              fontFamily: "var(--font-fraunces), serif",
              fontSize: "var(--fs-body-s)",
            }}
          >
            {t("addNote")}{" "}
            <span className="font-bold not-italic">
              &ldquo;NA Outdoor donation&rdquo;
            </span>
          </div>
        </article>

        {/* ── Divider ──────────────────────────────── */}
        <div
          className="flex items-center gap-3"
          style={{ padding: "26px 4px 10px" }}
        >
          <div className="h-px flex-1 bg-espresso/15" />
          <span
            className="label text-espresso/70"
            style={{ fontSize: "10.5px", letterSpacing: "0.2em" }}
          >
            {t("otherWays")}
          </span>
          <div className="h-px flex-1 bg-espresso/15" />
        </div>

        {/* ── Secondary methods ────────────────────── */}
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4">
          <SecondaryCard
            label={t("bankNorway")}
            value="1506 0727 772"
            sub={`${t("account")} · Anonyme Narkomane`}
          />
          <SecondaryCard
            label={t("iban")}
            value="NO52 1506 0727 772"
            sub="DNB SWIFT: DNBANOKKXXX"
          />
          <SecondaryCard
            label={t("swish")}
            value="+47 917 74 143"
            sub="NA Outdoor"
          />

          {/* Cash card */}
          <div
            className="flex items-center gap-4 rounded-[12px] border-[1.5px] border-dashed border-espresso/20"
            style={{ padding: "18px" }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              style={{ background: "rgba(31,22,17,0.06)" }}
              aria-hidden
            >
              <span className="text-xl">💵</span>
            </div>
            <div className="flex-1">
              <div
                className="label text-espresso/70"
                style={{ fontSize: "10px", letterSpacing: "0.22em" }}
              >
                {t("cash")}
              </div>
              <div
                className="mt-1"
                style={{
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "var(--fs-body)",
                  lineHeight: "1.4",
                }}
              >
                {t("cashBody")}
              </div>
            </div>
          </div>
        </div>

        {/* ── Mailing address ──────────────────────── */}
        <div className="mt-8 md:mt-10">
          <div
            className="label text-espresso/70"
            style={{ fontSize: "10px", letterSpacing: "0.22em", marginBottom: "8px" }}
          >
            {tNav("mailingAddress")}
          </div>
          <address
            className="not-italic italic text-ink"
            style={{
              fontFamily: "var(--font-fraunces), serif",
              fontSize: "var(--fs-body-s)",
              lineHeight: "1.55",
              fontStyle: "italic",
            }}
          >
            Anonyme Narkomane · Område Øst · Service Komite
            <br />
            Hummeldalsvegen 1, 2406 Elverum
          </address>
        </div>
      </div>
    </div>
  );
}

function SecondaryCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div
      className="rounded-[12px] border border-espresso/10 bg-white"
      style={{ padding: "16px 18px" }}
    >
      <div
        className="label text-espresso/70"
        style={{ fontSize: "10px", letterSpacing: "0.22em" }}
      >
        {label}
      </div>
      <div className="mt-1.5 flex items-center gap-3">
        <div
          className="label flex-1 text-espresso"
          style={{
            fontSize: "clamp(18px, 3vw, 22px)",
            fontWeight: 700,
            letterSpacing: "0.05em",
          }}
        >
          {value}
        </div>
        <CopyButton value={value.replace(/\s/g, "")} compact />
      </div>
      {sub && (
        <div
          className="mt-1 italic text-espresso/60"
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontSize: "12.5px",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
}
