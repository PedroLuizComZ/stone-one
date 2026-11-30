import { useTranslations } from "next-intl";

/**
 * SOS-016 — the five signs were five stacked paragraphs, which is exactly where a reader stops.
 * As numbered cards they can be scanned in ten seconds, and the numbering is not decoration: the
 * copy itself says "cinco sinais", and the brand's Instagram carousels are numbered the same way.
 */
const ProblemGrid = ({
  namespace,
  count,
}: {
  namespace: string;
  count: number;
}) => {
  const t = useTranslations(namespace);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <div
          key={n}
          className="group border-body-color/10 hover:border-primary/40 dark:bg-dark/40 relative rounded-lg border bg-white/60 p-6 transition-colors"
        >
          <span
            aria-hidden
            className="text-primary/15 group-hover:text-primary/25 absolute top-4 right-5 text-5xl leading-none font-bold tabular-nums transition-colors"
          >
            {n}
          </span>
          <h3 className="relative mb-3 max-w-[85%] text-lg font-bold text-black dark:text-white">
            {t(`problem${n}Title`)}
          </h3>
          <p className="text-body-color relative text-base leading-relaxed font-medium">
            {t(`problem${n}`)}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProblemGrid;
