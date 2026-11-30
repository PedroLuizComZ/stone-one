import { useTranslations } from "next-intl";

const Check = () => (
  <svg
    viewBox="0 0 20 20"
    className="text-primary mt-0.5 h-5 w-5 shrink-0"
    aria-hidden
  >
    <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.15" />
    <path
      d="M6 10.2l2.6 2.6L14 7.4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * SOS-016 rev 2 — the owner did not want the exclusions standing as a column equal in weight to
 * what a project includes: on a service page the two are not equally interesting, and giving them
 * the same shape made the page read as half disclaimer.
 *
 * So the inclusions get the whole width and the exclusions move inside a <details>. Native rather
 * than a React toggle on purpose: no client JS, keyboard and screen-reader behaviour for free, and
 * the text stays in the DOM, so it is still indexed and still there for the reader who looks —
 * which was the whole reason for publishing it (SOS-015 R0, PARTE 1).
 */
const ScopeSection = ({
  namespace,
  includedCount,
  excludedCount,
}: {
  namespace: string;
  includedCount: number;
  excludedCount: number;
}) => {
  const t = useTranslations(namespace);
  const range = (count: number) =>
    Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div>
      <h2 className="mb-8 text-2xl font-bold text-black sm:text-3xl dark:text-white">
        {t("includedTitle")}
      </h2>

      <ul className="mb-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {range(includedCount).map((n) => (
          <li key={n} className="flex gap-3">
            <Check />
            <span>
              <strong className="mb-1 block text-base font-semibold text-black dark:text-white">
                {t(`included${n}Title`)}
              </strong>
              <span className="text-body-color text-sm leading-relaxed font-medium">
                {t(`included${n}`)}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <details className="group border-body-color/15 rounded-lg border">
        <summary className="text-body-color hover:text-primary flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-sm font-semibold transition-colors">
          {t("excludedTitle")}
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M5 8l5 5 5-5" />
          </svg>
        </summary>
        <div className="border-body-color/10 border-t px-6 pt-5 pb-6">
          <p className="text-body-color/80 mb-4 text-sm leading-relaxed font-medium">
            {t("excludedIntro")}
          </p>
          <ul className="text-body-color/80 flex flex-col gap-2.5 text-sm leading-relaxed font-medium">
            {range(excludedCount).map((n) => (
              <li key={n} className="flex gap-2.5">
                <span aria-hidden className="text-body-color/40 select-none">
                  —
                </span>
                {t(`excluded${n}`)}
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
};

export default ScopeSection;
