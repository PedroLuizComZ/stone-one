import { useTranslations } from "next-intl";

export type DiagramVariant = "spreadsheet" | "islands";

const BRAND = "#4a6cf7";

/** Both halves share one viewBox width so they render at the same scale side by side. */
const WIDTH = 280;
/** Where the first row of boxes starts; the column label sits above it. */
const TOP = 38;

const Label = ({ text }: { text: string }) => (
  <text
    x="0"
    y="18"
    className="fill-current text-[11px] font-semibold tracking-wider uppercase opacity-50"
  >
    {text}
  </text>
);

/** The dashed, unlit box of the "before" side. */
const GhostBox = ({
  x,
  y,
  width,
  height,
  label,
  centered = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  centered?: boolean;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      width={width}
      height={height}
      rx="6"
      className="fill-current opacity-[0.06]"
    />
    <rect
      width={width}
      height={height}
      rx="6"
      className="stroke-current opacity-20"
      fill="none"
      strokeDasharray="4 3"
    />
    <text
      x={centered ? width / 2 : 12}
      y={height / 2 + 5}
      textAnchor={centered ? "middle" : "start"}
      className={
        centered
          ? "fill-current text-[13px] font-semibold opacity-70"
          : "fill-current text-[12px] font-medium opacity-70"
      }
    >
      {label}
    </text>
  </g>
);

/** The same box once it is connected: brand-coloured, solid. */
const LitBox = ({
  x,
  y,
  width,
  height,
  label,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx="6"
      fill={BRAND}
      fillOpacity="0.1"
    />
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx="6"
      stroke={BRAND}
      strokeWidth="1.5"
      fill="none"
    />
    <text
      x={x + width / 2}
      y={y + height / 2 + 5}
      textAnchor="middle"
      className="fill-current text-[13px] font-semibold"
    >
      {label}
    </text>
  </g>
);

/* The 2×2 grid both halves of the islands drawing share. It is spread wide enough for a hub
   that holds its own label: 88px between columns and 84px between rows for a 72px hub. On the
   "before" side the same spread leaves the middle empty, which is the point — nothing sits
   between these four. */
const GRID = {
  box: { width: 96, height: 50 },
  cells: [
    [0, 0],
    [184, 0],
    [0, 134],
    [184, 134],
  ] as const,
  hub: { x: 140, y: 92, r: 36 },
  /* Spokes start at the box corner facing the hub, not at its centre: the boxes are filled at
     10% opacity, so a line that begins under one shows straight through it. */
  spokes: [
    [96, 50],
    [184, 50],
    [96, 134],
    [184, 134],
  ] as const,
};

/**
 * SOS-016 — each page opens with the problem drawn, not described. Inline SVG rather than an
 * image file: it inherits the brand colour, reads correctly in dark mode, costs no request and
 * stays sharp at any size. Labels come from the message file (SOS-015 R1.4).
 *
 * The drawing is two panels and an arrow laid out by flexbox, not one wide SVG: on a phone the
 * panels stack and the arrow turns to point down, so each half gets the full width instead of
 * being scaled to a third of it and becoming unreadable.
 */
const HeroDiagram = ({
  namespace,
  variant,
}: {
  namespace: string;
  variant: DiagramVariant;
}) => {
  const t = useTranslations(namespace);
  const height = variant === "islands" ? 230 : 190;
  const viewBox = `0 0 ${WIDTH} ${height}`;
  const panelClass = "h-auto w-full max-w-[340px] sm:max-w-none sm:flex-1";

  return (
    <figure className="border-body-color/10 dark:bg-dark/40 mb-10 overflow-hidden rounded-lg border bg-white/60 p-5 sm:p-8">
      <div
        role="img"
        aria-label={t("diagramAlt")}
        className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6"
      >
        {/* before */}
        <svg viewBox={viewBox} className={panelClass} aria-hidden>
          <Label text={t("diagramBefore")} />
          {variant === "spreadsheet"
            ? [0, 1, 2].map((row) => (
                <GhostBox
                  key={row}
                  x={0}
                  y={TOP + row * 52}
                  width={WIDTH}
                  height={40}
                  label={t(`diagramBeforeItem${row + 1}`)}
                />
              ))
            : GRID.cells.map(([x, y], index) => (
                <GhostBox
                  key={index}
                  x={x}
                  y={TOP + y}
                  width={GRID.box.width}
                  height={GRID.box.height}
                  label={t(`diagramBeforeItem${index + 1}`)}
                  centered
                />
              ))}
        </svg>

        {/* the move */}
        <svg
          viewBox="0 0 64 24"
          className="h-6 w-16 shrink-0 rotate-90 sm:rotate-0"
          aria-hidden
        >
          <line x1="4" y1="12" x2="50" y2="12" stroke={BRAND} strokeWidth="2" />
          <path d="M48 5l10 7-10 7z" fill={BRAND} />
        </svg>

        {/* after */}
        <svg viewBox={viewBox} className={panelClass} aria-hidden>
          <Label text={t("diagramAfter")} />
          {variant === "spreadsheet" ? (
            <g transform={`translate(0, ${TOP})`}>
              <rect
                width={WIDTH}
                height="144"
                rx="8"
                fill={BRAND}
                fillOpacity="0.1"
              />
              <rect
                width={WIDTH}
                height="144"
                rx="8"
                stroke={BRAND}
                strokeWidth="1.5"
                fill="none"
              />
              <rect
                x="16"
                y="16"
                width={WIDTH - 32}
                height="26"
                rx="4"
                fill={BRAND}
                fillOpacity="0.85"
              />
              <text x="28" y="34" className="text-[12px] font-bold" fill="#fff">
                {t("diagramAfterTitle")}
              </text>
              {[0, 1, 2].map((row) => (
                <g key={row} transform={`translate(16, ${56 + row * 28})`}>
                  <circle cx="7" cy="9" r="5" fill={BRAND} fillOpacity="0.5" />
                  <rect
                    x="22"
                    y="5"
                    width={row === 2 ? 140 : WIDTH - 54}
                    height="9"
                    rx="4"
                    className="fill-current opacity-20"
                  />
                </g>
              ))}
            </g>
          ) : (
            <g transform={`translate(0, ${TOP})`}>
              {GRID.spokes.map(([x, y], index) => (
                <line
                  key={`spoke-${index}`}
                  x1={x}
                  y1={y}
                  x2={GRID.hub.x}
                  y2={GRID.hub.y}
                  stroke={BRAND}
                  strokeWidth="1.5"
                  strokeOpacity="0.5"
                />
              ))}
              {GRID.cells.map(([x, y], index) => (
                <LitBox
                  key={index}
                  x={x}
                  y={y}
                  width={GRID.box.width}
                  height={GRID.box.height}
                  label={t(`diagramBeforeItem${index + 1}`)}
                />
              ))}
              <circle
                cx={GRID.hub.x}
                cy={GRID.hub.y}
                r={GRID.hub.r}
                fill={BRAND}
              />
              <text
                x={GRID.hub.x}
                y={GRID.hub.y + 4}
                textAnchor="middle"
                className="text-[10.5px] font-bold"
                fill="#fff"
              >
                {t("diagramAfterTitle")}
              </text>
            </g>
          )}
        </svg>
      </div>
      <figcaption className="text-body-color mt-4 text-center text-sm font-medium">
        {t("diagramCaption")}
      </figcaption>
    </figure>
  );
};

export default HeroDiagram;
