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
  // Five cards in two columns leave a hole beside the fifth. The odd one out takes the whole
  // row and lays title and text side by side, so it reads as a deliberate closing card.
  const spansRow = (n: number) => n === count && count % 2 === 1;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <div
          key={n}
          className={`group border-body-color/10 hover:border-primary/40 dark:bg-dark/40 relative rounded-lg border bg-white/60 p-6 transition-colors ${
            spansRow(n) ? "md:col-span-2 md:flex md:gap-10" : ""
          }`}
        >
          <span
            aria-hidden
            className="text-primary/15 group-hover:text-primary/25 absolute top-4 right-5 text-5xl leading-none font-bold tabular-nums transition-colors"
          >
            {n}
          </span>
          <h3
            className={`relative mb-3 max-w-[85%] text-lg font-bold text-black dark:text-white ${
              spansRow(n) ? "md:mb-0 md:w-[36%] md:shrink-0" : ""
            }`}
          >
            {t(`problem${n}Title`)}
          </h3>
          <p
            className={`text-body-color relative text-base leading-relaxed font-medium ${
              spansRow(n) ? "md:pr-16" : ""
            }`}
          >
            {t(`problem${n}`)}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProblemGrid;
