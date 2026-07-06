import { useTranslations } from "next-intl";
import SectionTitle from "../Common/SectionTitle";

const steps = ["step1", "step2", "step3", "step4"] as const;

const Process = () => {
  const t = useTranslations("Process");

  return (
    <section id="process" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="bg-primary flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full text-xl font-bold text-white">
                  {index + 1}
                </span>
                {index < steps.length - 1 && (
                  <span className="bg-primary/20 hidden h-0.5 w-full lg:block" />
                )}
              </div>
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                {t(`${step}Title`)}
              </h3>
              <p className="text-body-color text-base leading-relaxed font-medium">
                {t(`${step}Text`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
