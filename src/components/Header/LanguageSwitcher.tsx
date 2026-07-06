"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";

const locales = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
] as const;

const LanguageSwitcher = () => {
  const pathname = usePathname();
  const activeLocale = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-full border border-body-color/20 px-2 py-1 dark:border-white/20">
      {locales.map(({ code, label }) => (
        <Link
          key={code}
          href={pathname}
          locale={code}
          className={`rounded-full px-2 py-0.5 text-xs font-semibold transition ${
            activeLocale === code
              ? "bg-primary text-white"
              : "text-dark hover:text-primary dark:text-white/70 dark:hover:text-white"
          }`}
        >
          {label}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
