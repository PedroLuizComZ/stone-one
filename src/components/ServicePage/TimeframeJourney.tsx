import { useTranslations } from "next-intl";

export type StageIcon = "seed" | "sprout" | "tree" | "lens" | "plug" | "waves";

const ICONS: Record<StageIcon, React.ReactNode> = {
  // germination — the custom-systems page: a first delivery is a sprout, not a finished plant
  seed: <ellipse cx="16" cy="19" rx="5" ry="7" transform="rotate(-20 16 19)" />,
  sprout: (
    <>
      <path
        d="M16 27v-11"
        strokeWidth="2.5"
        stroke="currentColor"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M16 18c-5 0-8-2.5-8-7 5 0 8 2.5 8 7zM16 20c4 0 6.5-2 6.5-5.5-4 0-6.5 2-6.5 5.5z"
        fill="currentColor"
      />
    </>
  ),
  // one canopy, not three overlapping circles — at 32px those merged into a cloud
  tree: (
    <>
      <path
        d="M16 28v-9"
        strokeWidth="2.5"
        stroke="currentColor"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="16" cy="13" r="9" />
    </>
  ),
  // the integration page: look first, then connect, then the waves that follow
  lens: (
    <>
      <circle
        cx="14"
        cy="14"
        r="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M19.5 19.5L26 26"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  // a chain link, not a plug: two rounded rectangles at 32px read as a dumbbell
  plug: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M13 19l-2 2a4.5 4.5 0 01-6.4-6.4l3.6-3.6a4.5 4.5 0 016.4 0" />
      <path d="M19 13l2-2a4.5 4.5 0 016.4 6.4l-3.6 3.6a4.5 4.5 0 01-6.4 0" />
    </g>
  ),
  waves: (
    <>
      <path
        d="M5 13c3-3 5-3 8 0s5 3 8 0 5-3 6-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M5 20c3-3 5-3 8 0s5 3 8 0 5-3 6-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </>
  ),
};

export interface JourneyStage {
  icon: StageIcon;
  /** Message key prefix: `${key}Week`, `${key}Title`, `${key}Text`. */
  key: string;
  /** The stage where the thing first becomes usable — the one the visitor came to find. */
  highlight?: boolean;
}

/**
 * SOS-016 rev 2 — the duration was a bar on a week axis, which is accurate and says nothing about
 * what you actually get. The owner asked for the analogy instead: an egg, and four weeks later a
 * chick. So the timeline shows stages, not a measurement — seed, sprout, tree on the custom
 * systems page — and the first delivery is the sprout: real, visible, and nowhere near finished.
 *
 * That framing carries SOS-015's caveat for free. Nothing germinates on a fixed date, which is
 * exactly what the owner asked the page to say about a bespoke project's schedule.
 */
const TimeframeJourney = ({
  namespace,
  stages,
}: {
  namespace: string;
  stages: readonly JourneyStage[];
}) => {
  const t = useTranslations(namespace);

  return (
    <div>
      <div className="relative grid gap-10 md:grid-cols-3 md:gap-6">
        {/* the line the stages sit on, behind them */}
        <span
          aria-hidden
          className="via-primary/40 absolute top-8 right-[16%] left-[16%] hidden h-0.5 bg-gradient-to-r from-transparent to-transparent md:block"
        />

        {stages.map((stage) => (
          <div key={stage.key} className="relative text-center">
            <span
              className={`relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
                stage.highlight
                  ? "border-primary bg-primary text-white"
                  : "border-primary/25 text-primary dark:bg-dark bg-white"
              }`}
            >
              <svg
                viewBox="0 0 32 32"
                className="h-8 w-8"
                fill="currentColor"
                aria-hidden
              >
                {ICONS[stage.icon]}
              </svg>
            </span>
            <p
              className={`mb-1 text-xs font-bold tracking-wider uppercase ${
                stage.highlight ? "text-primary" : "text-body-color/60"
              }`}
            >
              {t(`${stage.key}Week`)}
            </p>
            <h3 className="mb-2 text-lg font-bold text-black dark:text-white">
              {t(`${stage.key}Title`)}
            </h3>
            <p className="text-body-color mx-auto max-w-[300px] text-sm leading-relaxed font-medium">
              {t(`${stage.key}Text`)}
            </p>
          </div>
        ))}
      </div>

      <p className="border-primary/40 text-body-color mt-10 border-l-4 pl-5 text-base leading-relaxed font-medium italic">
        {t("journeyAnalogy")}
      </p>
    </div>
  );
};

export default TimeframeJourney;
