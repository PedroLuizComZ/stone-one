"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { isPtOnly } from "@/lib/seo";
import { useLocale } from "next-intl";

const locales = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
] as const;

// Segmented toggle: the ACTIVE language is highlighted; clicking anywhere
// switches to the other one.
const LanguageSwitcher = () => {
  const pathname = usePathname();
  const activeLocale = useLocale();

  // SOS-015 R2.4: on a Portuguese-only page the English URL answers 404, so the toggle would be
  // a visible link to a dead end. Hiding it beats sending the reader somewhere else silently.
  if (isPtOnly(pathname)) {
    return null;
  }

  const targetLocale = activeLocale === "en" ? "pt-BR" : "en";
  const ariaLabel =
    activeLocale === "en" ? "Mudar para Português" : "Switch to English";

  return (
    <Link
      href={pathname}
      locale={targetLocale}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="group border-body-color/20 hover:border-primary dark:hover:border-primary flex cursor-pointer items-center rounded-full border p-1 transition dark:border-white/20"
    >
      {locales.map(({ code, label }) => (
        <span
          key={code}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
            activeLocale === code
              ? "bg-primary text-white"
              : "text-body-color group-hover:text-primary dark:text-white/50 dark:group-hover:text-white"
          }`}
        >
          {label}
        </span>
      ))}
    </Link>
  );
};

export default LanguageSwitcher;
