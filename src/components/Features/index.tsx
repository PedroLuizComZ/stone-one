import { useTranslations } from "next-intl";
import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import {
  aiIcon,
  designIcon,
  mobileIcon,
  sitesIcon,
  supportIcon,
  systemsIcon,
} from "./featureIcons";

const featureKeys = [
  { key: "sites", icon: sitesIcon },
  { key: "systems", icon: systemsIcon },
  { key: "mobile", icon: mobileIcon },
  { key: "ai", icon: aiIcon },
  { key: "design", icon: designIcon },
  { key: "support", icon: supportIcon },
] as const;

const Features = () => {
  const t = useTranslations("Features");

  return (
    <>
      <section id="features" className="py-16 md:py-20 lg:py-28">
        <div className="container">
          <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {featureKeys.map(({ key, icon }, index) => (
              <SingleFeature
                key={key}
                feature={{
                  id: index + 1,
                  icon,
                  title: t(`${key}.title`),
                  paragraph: t(`${key}.paragraph`),
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
