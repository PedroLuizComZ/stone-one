import { useTranslations } from "next-intl";

/**
 * SOS-016 rev 2 — three numbered paragraphs in a row read as three paragraphs, not as a sequence.
 * The steps are now cards with the number sitting on the top edge and a chevron between them, so
 * the order is visible before a word is read. On narrow screens the chevron turns to point down,
 * which is the direction the eye actually travels there.
 */
const Chevron = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

const StepsTimeline = ({ namespace }: { namespace: string }) => {
  const t = useTranslations(namespace);

  return (
    <div className="grid items-stretch gap-x-2 gap-y-8 pt-5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
      {[1, 2, 3].map((n) => (
        <div key={n} className="contents">
          {n > 1 && (
            <div className="flex items-center justify-center">
              <Chevron className="text-primary/40 h-6 w-6 rotate-90 md:rotate-0" />
            </div>
          )}
          <div className="border-body-color/10 hover:border-primary/40 dark:bg-dark/40 relative h-full rounded-lg border bg-white/60 px-6 pt-10 pb-7 transition-colors">
            <span className="bg-primary absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white shadow-sm">
              {n}
            </span>
            <h3 className="mb-3 text-lg font-bold text-black dark:text-white">
              {t(`how${n}Title`)}
            </h3>
            <p className="text-body-color text-sm leading-relaxed font-medium">
              {t(`how${n}Text`)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StepsTimeline;
