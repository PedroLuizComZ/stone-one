"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="relative z-10 flex min-h-screen items-center overflow-hidden pt-36 pb-16 md:pb-20 lg:pb-28">
      <div className="container">
        <div className="mx-auto max-w-[530px] text-center">
          <h1 className="mb-4 text-7xl font-bold text-primary">404</h1>
          <h2 className="mb-4 text-2xl font-bold text-black sm:text-3xl dark:text-white">
            {t("title")}
          </h2>
          <p className="text-body-color mb-10 text-base font-medium leading-relaxed">
            {t("description")}
          </p>
          <Link
            href="/"
            className="bg-primary hover:bg-primary/90 inline-block rounded-xs px-8 py-3 text-base font-semibold text-white duration-300"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
