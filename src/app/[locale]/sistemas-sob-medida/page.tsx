import Breadcrumb from "@/components/Common/Breadcrumb";
import ServicePage from "@/components/ServicePage";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { routing } from "@/i18n/routing";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

const QUESTION_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

const JOURNEY_STAGES = [
  { icon: "seed", key: "journey1" },
  { icon: "sprout", key: "journey2", highlight: true },
  { icon: "tree", key: "journey3" },
] as const;

const PATH = "/sistemas-sob-medida";

/**
 * SOS-015 R2.3 — this page is Portuguese only. The guard lives in both exports because
 * generateMetadata runs first: without it, every /en request calls getTranslations on a namespace
 * en.json does not have and floods the log before the 404 it was always going to produce.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== routing.defaultLocale) notFound();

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
  if (locale !== routing.defaultLocale) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("SistemasSobMedida");

  return (
    <>
      <ServiceJsonLd
        name={t("h1")}
        description={t("metaDescription")}
        path={PATH}
      />
      <Breadcrumb pageName={t("h1")} description={t("metaDescription")} />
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
