import { useLocale, useTranslations } from "next-intl";
import { isLinkableIn } from "@/lib/seo";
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
  { key: "systems", icon: systemsIcon, href: "/sistemas-sob-medida" },
  { key: "mobile", icon: mobileIcon },
  { key: "ai", icon: aiIcon },
  { key: "design", icon: designIcon },
  { key: "support", icon: supportIcon },
] as const;

const Features = () => {
  const t = useTranslations("Features");
  const locale = useLocale();

  return (
    <>
      <section id="features" className="py-16 md:py-20 lg:py-28">
        <div className="container">
          <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {featureKeys.map((item, index) => (
              <SingleFeature
                key={item.key}
                feature={{
                  id: index + 1,
                  icon: item.icon,
                  title: t(`${item.key}.title`),
                  paragraph: t(`${item.key}.paragraph`),
                  // R4.2: in English the card stays a plain card — the page it would open is a 404.
                  ...("href" in item && isLinkableIn(locale, item.href)
                    ? { href: item.href }
                    : {}),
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
