"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";

/**
 * SOS-015 D5 — one array feeds the accordion and the FAQPage schema. There is no code path that
 * adds a question to the schema without adding it to the page, which is the guarantee R3.3 asks
 * for; it is structural rather than tested (see design, D9).
 */
export interface FaqSectionProps {
  /** Message namespace holding title, paragraph and the q/a pairs. */
  namespace: string;
  /** Question keys, in render order. Each "qN" pairs with its "aN". */
  questionKeys: readonly string[];
  /** The home page keeps its section wrapper; a landing page supplies its own. */
  showSectionTitle?: boolean;
  /**
   * SOS-016 — inside a page that already has a section, a container and a measure of its own,
   * the FAQ must not bring a second set: nested padding opened a 150px hole under the heading
   * and the nested container shifted the cards off the column the heading sits on.
   */
  embedded?: boolean;
}

const FaqSection = ({
  namespace,
  questionKeys,
  showSectionTitle = true,
  embedded = false,
}: FaqSectionProps) => {
  const t = useTranslations(namespace);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questionKeys.map((key) => ({
      "@type": "Question",
      name: t(key),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(key.replace("q", "a")),
      },
    })),
  };

  return (
    <section
      id="faq"
      className={embedded ? undefined : "py-16 md:py-20 lg:py-28"}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className={embedded ? undefined : "container"}>
        {showSectionTitle ? (
          <SectionTitle title={t("title")} paragraph={t("paragraph")} center />
        ) : null}

        <div className={embedded ? undefined : "mx-auto max-w-[800px]"}>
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
                      {t(key.replace("q", "a"))}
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

export default FaqSection;
