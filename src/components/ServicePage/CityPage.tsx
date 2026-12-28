import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import FaqSection from "../FAQ/FaqSection";
import { Section, SectionHeading } from ".";
import ProblemGrid from "./ProblemGrid";
import StepsTimeline from "./StepsTimeline";

interface CityPageProps {
  namespace: string;
  problemCount: number;
  questionKeys: readonly string[];
  relatedHref: string;
}

/**
 * A page for one city. Each city has its own argument, problems and questions: the same text with
 * the city name swapped is what Google calls a doorway page.
 */
const CityPage = ({ namespace, problemCount, questionKeys, relatedHref }: CityPageProps) => {
  const t = useTranslations(namespace);

  return (
    <article>
      <Section wide first>
        <p className="text-body-color max-w-[770px] text-lg leading-relaxed font-medium">
          {t("intro")}
        </p>
      </Section>

      <Section alt wide>
        <SectionHeading>{t("problemTitle")}</SectionHeading>
        <p className="text-body-color mb-10 max-w-[640px] text-base leading-relaxed font-medium">
          {t("problemIntro")}
        </p>
        <ProblemGrid namespace={namespace} count={problemCount} />
      </Section>

      <Section wide>
        <SectionHeading>{t("howTitle")}</SectionHeading>
        <StepsTimeline namespace={namespace} />
      </Section>

      <Section alt wide>
        <Link
            href={relatedHref}
            className="group border-body-color/10 hover:border-primary/40 dark:bg-dark/40 mb-14 flex max-w-[800px] items-center justify-between gap-6 rounded-lg border bg-white/60 px-6 py-5 transition-colors"
          >
            <span className="text-body-color text-base leading-relaxed font-medium">
              {t.rich("related", {
                link: (chunks) => (
                  <span className="text-primary font-semibold group-hover:underline">
                    {chunks}
                  </span>
                ),
              })}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="text-primary h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>

        <SectionHeading>{t("faqTitle")}</SectionHeading>
        {/* Answers stay at a reading measure; the heading shares the left edge of every other
            section instead of starting 115px further in. */}
        <div className="max-w-[800px]">
          <FaqSection
            namespace={namespace}
            questionKeys={questionKeys}
            showSectionTitle={false}
            embedded
          />
        </div>
      </Section>

      <Section wide>
        <div className="from-primary to-primary/80 rounded-lg bg-gradient-to-br p-10 text-center sm:p-14">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mb-8 max-w-[560px] text-base leading-relaxed font-medium text-white/85">
            {t("ctaText")}
          </p>
          <Link
            href="/contact"
            className="text-primary inline-block rounded-md bg-white px-8 py-4 text-base font-semibold duration-300 hover:bg-white/90"
          >
            {t("ctaLabel")}
          </Link>
        </div>
      </Section>
    </article>
  );
};

export default CityPage;
