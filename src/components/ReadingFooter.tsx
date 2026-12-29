import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Back arrow and NA symbol under pamphlets and meeting formats. */
export default function ReadingFooter() {
  const t = useTranslations("common");
  const tNav = useTranslations("nav");

  return (
    <div className="mt-12 flex flex-col items-center gap-3 pt-4 pb-6">
      <Link
        href="/readings"
        aria-label={t("backToReadings")}
        className="group inline-flex items-center justify-center"
      >
        <Image
          src="/img/left-arrow-black.png"
          alt=""
          width={44}
          height={44}
          className="h-11 w-11 transition-transform group-hover:-translate-x-1 group-hover:scale-105"
        />
      </Link>

      <Image
        src="/design/na-symbol.png"
        alt="Narcotics Anonymous"
        width={52}
        height={52}
        className="opacity-85"
      />

      <div
        className="label text-espresso/70 text-center"
        style={{ fontSize: "10px", letterSpacing: "0.28em" }}
      >
        NA Outdoor · {tNav("brandTagline")}
      </div>
    </div>
  );
}
