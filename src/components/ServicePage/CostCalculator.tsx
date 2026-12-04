"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export type CalculatorVariant = "hours" | "entries";

interface CostCalculatorProps {
  namespace: string;
  variant: CalculatorVariant;
}

const Slider = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
  locale,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  suffix: string;
  locale: string;
}) => (
  <label className="block">
    <span className="mb-2 flex items-baseline justify-between gap-4">
      <span className="text-body-color text-sm font-medium">{label}</span>
      <span className="text-primary text-xl font-bold tabular-nums">
        {value.toLocaleString(locale)}
        <span className="text-body-color ml-1 text-xs font-medium">
          {suffix}
        </span>
      </span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="accent-primary bg-primary/20 h-1.5 w-full cursor-pointer appearance-none rounded-full"
    />
  </label>
);

/**
 * SOS-016 — the page has no client case study to tell and will not invent one (SOS-015 R0,
 * PARTE 3). What replaces it is the reader running the numbers on their own operation, which is
 * concrete, needs no client, and cannot be copied by a competitor using someone else's argument.
 *
 * Every visible string comes from the message file (SOS-015 R1.4); only the arithmetic is here.
 */
const CostCalculator = ({ namespace, variant }: CostCalculatorProps) => {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const [primaryValue, setPrimaryValue] = useState(variant === "hours" ? 2 : 3);
  const [secondaryValue, setSecondaryValue] = useState(
    variant === "hours" ? 6 : 200,
  );

  // hours: people × hours per month × 12 months.
  // entries: entries per month × the systems that are NOT fed automatically × 12 months.
  const perYear =
    variant === "hours"
      ? primaryValue * secondaryValue * 12
      : secondaryValue * Math.max(primaryValue - 1, 0) * 12;

  // 40 seconds per manual entry is the conservative end of what re-keying one record takes.
  const hoursPerYear = variant === "hours" ? perYear : (perYear * 40) / 3600;
  const workingDays = hoursPerYear / 8;

  return (
    <section className="border-primary/20 from-primary/10 dark:border-primary/30 overflow-hidden rounded-lg border bg-gradient-to-br to-transparent">
      <div className="p-8 sm:p-10">
        <h2 className="mb-2 text-2xl font-bold text-black sm:text-3xl dark:text-white">
          {t("calcTitle")}
        </h2>
        <p className="text-body-color mb-8 max-w-[560px] text-base leading-relaxed font-medium">
          {t("calcText")}
        </p>

        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex max-w-[420px] flex-col gap-6">
            <Slider
              label={t("calcPrimaryLabel")}
              value={primaryValue}
              min={variant === "hours" ? 1 : 2}
              max={variant === "hours" ? 12 : 8}
              step={1}
              onChange={setPrimaryValue}
              suffix={t("calcPrimarySuffix")}
              locale={locale}
            />
            <Slider
              label={t("calcSecondaryLabel")}
              value={secondaryValue}
              min={variant === "hours" ? 1 : 20}
              max={variant === "hours" ? 40 : 2000}
              step={variant === "hours" ? 1 : 20}
              onChange={setSecondaryValue}
              suffix={t("calcSecondarySuffix")}
              locale={locale}
            />
          </div>

          <div
            aria-live="polite"
            className="dark:bg-dark rounded-md bg-white p-8 text-center shadow-sm"
          >
            <p className="text-body-color mb-1 text-xs font-semibold tracking-wider uppercase">
              {t("calcResultLabel")}
            </p>
            <p className="text-primary text-5xl font-bold tabular-nums">
              {Math.round(hoursPerYear).toLocaleString(locale)}
            </p>
            <p className="text-body-color mb-4 text-sm font-medium">
              {t("calcResultUnit")}
            </p>
            <p className="border-body-color/15 text-body-color border-t pt-4 text-sm font-medium">
              {t("calcResultEquivalent", {
                days: Math.round(workingDays).toLocaleString(locale),
              })}
            </p>
          </div>
        </div>

        <p className="text-body-color/80 mt-8 text-sm leading-relaxed font-medium italic">
          {t("calcFootnote")}
        </p>
      </div>
    </section>
  );
};

export default CostCalculator;
