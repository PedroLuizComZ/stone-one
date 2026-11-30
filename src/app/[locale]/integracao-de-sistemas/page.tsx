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
  { icon: "lens", key: "journey1" },
  { icon: "plug", key: "journey2", highlight: true },
  { icon: "waves", key: "journey3" },
] as const;

const PATH = "/integracao-de-sistemas";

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
  if (locale !== routing.defaultLocale) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("IntegracaoDeSistemas");

  return (
    <>
      <ServiceJsonLd
        name={t("h1")}
        description={t("metaDescription")}
        path={PATH}
      />
      <Breadcrumb pageName={t("h1")} description={t("metaDescription")} />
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
