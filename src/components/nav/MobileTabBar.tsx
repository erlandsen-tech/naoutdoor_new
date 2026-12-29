"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { TAB_ITEMS, activeId } from "./navConfig";
import { NAV_ICONS } from "./NavIcons";
import { Link } from "@/i18n/navigation";

export default function MobileTabBar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const active = activeId(pathname);

  return (
    <nav
      aria-label={t("primaryNavMobile")}
      className="lg:hidden fixed left-2 right-2 z-40 h-16 rounded-[22px] backdrop-blur-xl"
      style={{
        bottom: "var(--tabbar-offset)",
        background: "rgba(31, 22, 17, 0.92)",
        boxShadow: "var(--shadow-tabbar)",
      }}
    >
      <ul className="grid h-full grid-cols-5">
        {TAB_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.id];
          const isActive = active === item.id;
          const label = t(item.id);
          const shortLabel = t(`${item.id}Short` as const);
          return (
            <li key={item.id} className="flex">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                aria-label={label}
                className={`group flex w-full flex-col items-center justify-center gap-[3px] rounded-[20px] px-1 transition-colors ${
                  isActive ? "text-sunset" : "text-cream/65 active:text-cream"
                }`}
              >
                <Icon size={22} />
                <span
                  className="label text-[10.5px]"
                  style={{ letterSpacing: "0.04em" }}
                >
                  {shortLabel}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
