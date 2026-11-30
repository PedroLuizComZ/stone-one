"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { trackContact } from "@/lib/analytics";
import { whatsappHref as buildWhatsappHref, whatsappMessageKey } from "@/lib/whatsapp";
import { useTranslations } from "next-intl";

const CtaSection = () => {
  const t = useTranslations("CtaSection");
  const tWhats = useTranslations("WhatsApp");
  const whatsappHref = buildWhatsappHref(tWhats(whatsappMessageKey(usePathname())));

  return (
    <section className="relative z-10 overflow-hidden py-16 md:py-20">
      <div className="container">
        <div className="bg-primary relative overflow-hidden rounded-md px-8 py-14 text-center md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20"
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 600 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
            >
              <circle cx="80" cy="40" r="140" fill="white" fillOpacity="0.6" />
              <circle
                cx="540"
                cy="260"
                r="180"
                fill="white"
                fillOpacity="0.5"
              />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              {t("title")}
            </h2>
            <p className="mx-auto mb-10 max-w-[560px] text-base text-white/80 md:text-lg">
              {t("paragraph")}
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="text-primary inline-block rounded-xs bg-white px-8 py-4 text-base font-semibold duration-300 ease-in-out hover:bg-white/90"
              >
                {t("ctaQuote")}
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp_click", "cta_section")}
                className="inline-flex items-center gap-2 rounded-xs bg-green-500 px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-green-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.52 3.48A11.8 11.8 0 0012 0C5.37 0 .02 5.37.02 12c0 2.11.55 4.15 1.6 5.95L0 24l6.22-1.63A12 12 0 0012 24c6.63 0 12-5.37 12-12 0-3.18-1.24-6.18-3.48-8.52zM12 22c-1.83 0-3.63-.5-5.2-1.45l-.37-.22-3.7.97.99-3.61-.24-.38A10.03 10.03 0 012 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10zm5.36-6.67c-.29-.15-1.7-.84-1.97-.94-.26-.1-.45-.15-.64.15-.19.29-.74.94-.9 1.12-.17.19-.33.21-.62.07-.29-.15-1.22-.45-2.32-1.44-.86-.76-1.44-1.7-1.61-1.98-.17-.29-.02-.45.13-.6.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.13-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.48h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.42s1.02 2.81 1.16 3.01c.14.19 2 3.05 4.85 4.28.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.07 1.7-.7 1.95-1.38.24-.67.24-1.25.17-1.38-.07-.12-.26-.19-.55-.34z" />
                </svg>
                {t("ctaWhatsApp")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
