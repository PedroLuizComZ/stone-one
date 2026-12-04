import Breadcrumb from "@/components/Common/Breadcrumb";
import ServicePage from "@/components/ServicePage";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

const QUESTION_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

const JOURNEY_STAGES = [
  { icon: "lens", key: "journey1" },
  { icon: "plug", key: "journey2", highlight: true },
  { icon: "waves", key: "journey3" },
] as const;

const PATH = "/integracao-de-sistemas";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "IntegracaoDeSistemas",
  });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      locale: ogLocale(locale),
      title: t("metaTitle"),
      description: t("metaDescription"),
    },
  };
}

export default async function IntegracaoDeSistemasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("IntegracaoDeSistemas");

  return (
    <>
      <ServiceJsonLd
        name={t("h1")}
        description={t("metaDescription")}
        locale={locale}
        path={PATH}
      />
      <Breadcrumb pageName={t("h1")} description={t("lead")} />
      <ServicePage
        namespace="IntegracaoDeSistemas"
        problemCount={5}
        includedCount={5}
        excludedCount={4}
        questionKeys={QUESTION_KEYS}
        diagram="islands"
        calculator="entries"
        journeyStages={JOURNEY_STAGES}
      />
    </>
  );
}
