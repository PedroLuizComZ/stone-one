import Breadcrumb from "@/components/Common/Breadcrumb";
import ServicePage from "@/components/ServicePage";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

const QUESTION_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

const JOURNEY_STAGES = [
  { icon: "seed", key: "journey1" },
  { icon: "sprout", key: "journey2", highlight: true },
  { icon: "tree", key: "journey3" },
] as const;

const PATH = "/sistemas-sob-medida";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "SistemasSobMedida" });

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

export default async function SistemasSobMedidaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("SistemasSobMedida");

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
        namespace="SistemasSobMedida"
        problemCount={5}
        includedCount={5}
        excludedCount={5}
        questionKeys={QUESTION_KEYS}
        diagram="spreadsheet"
        calculator="hours"
        journeyStages={JOURNEY_STAGES}
        relatedHref={"/integracao-de-sistemas"}
      />
    </>
  );
}
