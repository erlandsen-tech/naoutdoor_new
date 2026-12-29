"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "./navConfig";

export default function Footer() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("home");

  return (
    <footer
      className="mt-12 border-t border-espresso/10 pb-[calc(var(--tabbar-h)+var(--tabbar-offset))] md:mt-20 lg:pb-0"
      style={{ background: "var(--color-cream-soft)" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div
            className="label text-[11px] text-sunset-deep"
            style={{ letterSpacing: "0.22em" }}
          >
            {t("brand")}
          </div>
          <p className="mt-3 max-w-sm text-[15px] leading-[1.55] text-ink/80">
            {tFooter("about")}
          </p>
          <p
            className="mt-4 max-w-sm text-[13px] italic leading-[1.5] text-ink/70"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            {tFooter("aboutTail")}
          </p>
        </div>

        <div>
          <div
            className="label text-[10px] text-ink/70"
            style={{ letterSpacing: "0.22em" }}
          >
            {t("primaryNav")}
          </div>
          <ul className="mt-3 space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="text-[15px] text-espresso hover:text-sunset-deep transition-colors"
                >
                  {t(item.id)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div
            className="label text-[10px] text-ink/70"
            style={{ letterSpacing: "0.22em" }}
          >
            {t("mailingAddress")}
          </div>
          <address
            className="mt-3 not-italic text-[14px] leading-[1.55] text-ink/80"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Anonyme Narkomane · Område Øst · Service Komite
            <br />
            Hummeldalsvegen 1, 2406 Elverum
          </address>
        </div>
      </div>

      <div className="border-t border-espresso/10">
        <div
          className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between label text-[10px] text-ink/70"
          style={{ letterSpacing: "0.22em" }}
        >
          <span>© {new Date().getFullYear()} · {t("brand")}</span>
          <span>{t("brandTagline")}</span>
        </div>
      </div>
    </footer>
  );
}
