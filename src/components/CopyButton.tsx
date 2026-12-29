"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function CopyButton({
  value,
  label,
  dark = false,
  compact = false,
}: {
  value: string;
  label?: string;
  dark?: boolean;
  compact?: boolean;
}) {
  const t = useTranslations("common");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("ok");
    } catch {
      setStatus("err");
    }
    setTimeout(() => setStatus("idle"), 1800);
  }

  if (compact) {
    const bg =
      status === "ok"
        ? "#16a34a"
        : status === "err"
          ? "#b91c1c"
          : "var(--color-espresso)";
    return (
      <button
        type="button"
        onClick={onCopy}
        aria-label={`${t("copy")} ${value}`}
        className="label cursor-pointer rounded-[8px] text-cream transition-colors"
        style={{
          padding: "8px 14px",
          minWidth: "76px",
          fontSize: "12px",
          letterSpacing: "0.14em",
          background: bg,
        }}
      >
        {status === "ok" ? t("copied") : status === "err" ? t("copyFailed") : t("copy")}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`${t("copy")} ${value}`}
      className="label mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] transition-colors"
      style={{
        padding: "12px 14px",
        border: dark
          ? "1.5px solid rgba(255,255,255,0.35)"
          : "1.5px solid var(--color-espresso)",
        background:
          status === "ok"
            ? "rgba(22,163,74,0.9)"
            : dark
              ? "rgba(255,255,255,0.15)"
              : "transparent",
        color: dark ? "#fff" : "var(--color-espresso)",
        fontSize: "12px",
        letterSpacing: "0.16em",
      }}
    >
      <span>
        {status === "ok"
          ? t("copiedToClipboard")
          : status === "err"
            ? t("couldNotCopy")
            : (label ?? t("copy"))}
      </span>
    </button>
  );
}
