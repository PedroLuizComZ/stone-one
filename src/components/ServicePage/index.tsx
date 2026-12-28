import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import FaqSection from "../FAQ/FaqSection";
import CostCalculator, { CalculatorVariant } from "./CostCalculator";
import HeroDiagram, { DiagramVariant } from "./HeroDiagram";
import ProblemGrid from "./ProblemGrid";
import ScopeSection from "./ScopeSection";
import StepsTimeline from "./StepsTimeline";
import TimeframeJourney, { JourneyStage } from "./TimeframeJourney";

export interface ServicePageProps {
  namespace: string;
  problemCount: number;
  includedCount: number;
  excludedCount: number;
  questionKeys: readonly string[];
  diagram: DiagramVariant;
  calculator: CalculatorVariant;
  journeyStages: readonly JourneyStage[];
  /** SOS-015 R4.4 — the contextual link to the sibling page, when this page has one. */
  relatedHref?: string;
}

/**
 * SOS-015 R1.2 fixes the section order: H1, the problem before any solution, what is and is not
 * included, how the work runs with a real timeframe, the FAQ, then the call to action.
 *
 * SOS-016 keeps that order and changes how each section is built. The first version rendered all
 * eight as <h2> + <p> in one 770px column: correct, indexable, and a wall of text nobody finishes.
 * Each block now has a shape of its own — a diagram, numbered cards, two columns, a calculator,
 * a bar — and the section backgrounds alternate, so the page has a rhythm to scroll through
 * instead of one uniform grey mass.
 */
export const Section = ({
  children,
  alt = false,
  wide = false,
  first = false,
}: {
  children: React.ReactNode;
  alt?: boolean;
  wide?: boolean;
  /** The breadcrumb above already pads the bottom; the opening section does not pad the top twice. */
  first?: boolean;
}) => (
  <section
    className={[
      alt ? "bg-gray-50 dark:bg-black/20" : "",
      first ? "pt-10 pb-14 md:pt-4 md:pb-16" : "py-14 md:py-16",
    ].join(" ")}
  >
    <div className="container">
      <div
        className={wide ? "mx-auto max-w-[1000px]" : "mx-auto max-w-[770px]"}
      >
        {children}
      </div>
    </div>
  </section>
);

export const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-8 text-2xl font-bold text-black sm:text-3xl dark:text-white">
    {children}
  </h2>
);

const ServicePage = ({
  namespace,
  problemCount,
  includedCount,
  excludedCount,
  questionKeys,
  diagram,
  calculator,
  journeyStages,
  relatedHref,
}: ServicePageProps) => {
  const t = useTranslations(namespace);

  return (
    <article>
      <Section wide first>
        <HeroDiagram namespace={namespace} variant={diagram} />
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
        <CostCalculator namespace={namespace} variant={calculator} />
      </Section>

      <Section alt wide>
        <ScopeSection
          namespace={namespace}
          includedCount={includedCount}
          excludedCount={excludedCount}
        />
      </Section>

      <Section wide>
        <SectionHeading>{t("howTitle")}</SectionHeading>
        <StepsTimeline namespace={namespace} />
      </Section>

      <Section alt wide>
        <SectionHeading>{t("timeframeTitle")}</SectionHeading>
        <TimeframeJourney namespace={namespace} stages={journeyStages} />
      </Section>

      <Section wide>
        {relatedHref ? (
          /* SOS-016 rev 3 — this used to share the left-border shape of the journey analogy
             right above it, so the two read as one note stacked under another. A cross-link is
             a card, like every other card on the page, and the whole card is the link. */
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
        ) : null}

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

export default ServicePage;
