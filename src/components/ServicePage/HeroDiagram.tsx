import { useTranslations } from "next-intl";

export type DiagramVariant = "spreadsheet" | "islands";

/**
 * SOS-016 — each page opens with the problem drawn, not described. Inline SVG rather than an
 * image file: it inherits the brand colour, reads correctly in dark mode, costs no request and
 * stays sharp at any size. Labels come from the message file (SOS-015 R1.4).
 */
const HeroDiagram = ({
  namespace,
  variant,
}: {
  namespace: string;
  variant: DiagramVariant;
}) => {
  const t = useTranslations(namespace);

  return (
    <figure className="border-body-color/10 dark:bg-dark/40 mb-10 overflow-hidden rounded-lg border bg-white/60 p-6 sm:p-8">
      <svg
        viewBox="0 0 640 220"
        className="h-auto w-full"
        role="img"
        aria-label={t("diagramAlt")}
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#4a6cf7" />
          </marker>
        </defs>

        {/* left: the situation today */}
        <text
          x="10"
          y="18"
          className="fill-current text-[11px] font-semibold tracking-wider uppercase opacity-50"
        >
          {t("diagramBefore")}
        </text>

        {variant === "spreadsheet" ? (
          <g>
            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(10, ${38 + row * 52})`}>
                <rect
                  width="230"
                  height="40"
                  rx="4"
                  className="fill-current opacity-[0.06]"
                />
                <rect
                  width="230"
                  height="40"
                  rx="4"
                  className="stroke-current opacity-20"
                  fill="none"
                  strokeDasharray="4 3"
                />
                <text
                  x="12"
                  y="24"
                  className="fill-current text-[12px] font-medium opacity-70"
                >
                  {t(`diagramBeforeItem${row + 1}`)}
                </text>
              </g>
            ))}
          </g>
        ) : (
          <g>
            {[
              [10, 38],
              [140, 38],
              [10, 120],
              [140, 120],
            ].map(([x, y], index) => (
              <g key={index} transform={`translate(${x}, ${y})`}>
                <rect
                  width="100"
                  height="58"
                  rx="6"
                  className="fill-current opacity-[0.06]"
                />
                <rect
                  width="100"
                  height="58"
                  rx="6"
                  className="stroke-current opacity-20"
                  fill="none"
                  strokeDasharray="4 3"
                />
                <text
                  x="50"
                  y="34"
                  textAnchor="middle"
                  className="fill-current text-[13px] font-semibold opacity-70"
                >
                  {t(`diagramBeforeItem${index + 1}`)}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* the move */}
        <line
          x1="272"
          y1="110"
          x2="352"
          y2="110"
          stroke="#4a6cf7"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />

        {/* right: the situation after */}
        <text
          x="382"
          y="18"
          className="fill-current text-[11px] font-semibold tracking-wider uppercase opacity-50"
        >
          {t("diagramAfter")}
        </text>

        {variant === "spreadsheet" ? (
          <g transform="translate(382, 38)">
            <rect
              width="248"
              height="144"
              rx="8"
              fill="#4a6cf7"
              fillOpacity="0.1"
            />
            <rect
              width="248"
              height="144"
              rx="8"
              stroke="#4a6cf7"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="16"
              y="16"
              width="216"
              height="26"
              rx="4"
              fill="#4a6cf7"
              fillOpacity="0.85"
            />
            <text x="28" y="34" className="text-[12px] font-bold" fill="#fff">
              {t("diagramAfterTitle")}
            </text>
            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(16, ${56 + row * 28})`}>
                <circle cx="7" cy="9" r="5" fill="#4a6cf7" fillOpacity="0.5" />
                <rect
                  x="22"
                  y="5"
                  width={row === 2 ? 120 : 194}
                  height="9"
                  rx="4"
                  className="fill-current opacity-20"
                />
              </g>
            ))}
          </g>
        ) : (
          <g transform="translate(360, 24)">
            {/* Spokes start at the box corner facing the hub, not at its centre: the boxes are
                filled at 10% opacity, so a line that begins under one shows straight through it. */}
            {[
              [96, 54],
              [164, 54],
              [96, 126],
              [164, 126],
            ].map(([x, y], index) => (
              <line
                key={`spoke-${index}`}
                x1={x}
                y1={y}
                x2="130"
                y2="90"
                stroke="#4a6cf7"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
            ))}
            {[
              [0, 0],
              [164, 0],
              [0, 126],
              [164, 126],
            ].map(([x, y], index) => (
              <g key={index}>
                <rect
                  x={x}
                  y={y}
                  width="96"
                  height="54"
                  rx="6"
                  fill="#4a6cf7"
                  fillOpacity="0.1"
                />
                <rect
                  x={x}
                  y={y}
                  width="96"
                  height="54"
                  rx="6"
                  stroke="#4a6cf7"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text
                  x={x + 48}
                  y={y + 32}
                  textAnchor="middle"
                  className="fill-current text-[13px] font-semibold"
                >
                  {t(`diagramBeforeItem${index + 1}`)}
                </text>
              </g>
            ))}
            <circle cx="130" cy="90" r="25" fill="#4a6cf7" />
            <text
              x="130"
              y="94"
              textAnchor="middle"
              className="text-[10px] font-bold"
              fill="#fff"
            >
              {t("diagramAfterTitle")}
            </text>
          </g>
        )}
      </svg>
      <figcaption className="text-body-color mt-4 text-center text-sm font-medium">
        {t("diagramCaption")}
      </figcaption>
    </figure>
  );
};

export default HeroDiagram;
