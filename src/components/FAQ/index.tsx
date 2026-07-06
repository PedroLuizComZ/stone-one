"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";

const questionKeys = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"] as const;

const FAQ = () => {
  const t = useTranslations("FAQ");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questionKeys.map((key) => ({
      "@type": "Question",
      name: t(key),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(key.replace("q", "a") as any),
      },
    })),
  };

  return (
    <section id="faq" className="py-16 md:py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container">
        <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

        <div className="mx-auto max-w-[800px]">
          {questionKeys.map((key, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={key}
                className="shadow-three dark:bg-gray-dark dark:shadow-two mb-4 rounded-xs bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-black sm:text-lg dark:text-white">
                    {t(key)}
                  </span>
                  <span
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      className="fill-current"
                    >
                      <path d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-body-color px-6 pb-5 text-base leading-relaxed font-medium">
                      {t(key.replace("q", "a") as any)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
