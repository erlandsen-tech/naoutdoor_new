import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

interface SubPageHeaderProps {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
}

/** Back link, eyebrow and title for the program and map pages. */
export default function SubPageHeader({
  backHref,
  backLabel,
  eyebrow,
  title,
}: SubPageHeaderProps) {
  const t = useTranslations("common");
  return (
    <div
      style={{
        paddingTop: "clamp(24px, 5vw, 48px)",
        paddingBottom: "clamp(16px, 3vw, 32px)",
      }}
    >
      <Link
        href={backHref}
        aria-label={`${t("back")}: ${backLabel}`}
        className="label inline-flex items-center gap-2 text-espresso/70 hover:text-espresso"
        style={{ fontSize: "11px", letterSpacing: "0.2em" }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        <span>{backLabel}</span>
      </Link>
      <div className="mt-4 text-center">
        <div
          className="label text-sunset-deep"
          style={{ fontSize: "10.5px", letterSpacing: "0.28em" }}
        >
          {eyebrow}
        </div>
        <h1
          className="display mt-2"
          style={{
            fontSize: "var(--fs-display-m)",
            lineHeight: "1",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          {title}
        </h1>
      </div>
    </div>
  );
}
