import Breadcrumb from "@/components/Common/Breadcrumb";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import CityPage from "@/components/ServicePage/CityPage";
import { routing } from "@/i18n/routing";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const PATH = "/desenvolvimento-de-software-sao-paulo";
const NAMESPACE = "SoftwareSaoPaulo";

type Props = { params: Promise<{ locale: string }> };

// Portuguese only: both exports guard, because generateMetadata runs before the page.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== routing.defaultLocale) notFound();
  const t = await getTranslations({ locale, namespace: NAMESPACE });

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

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== routing.defaultLocale) notFound();
  setRequestLocale(locale);
  const t = await getTranslations(NAMESPACE);

  return (
    <>
      <ServiceJsonLd
        name={t("h1")}
        description={t("metaDescription")}
        locale={locale}
        path={PATH}
        city="São Paulo"
      />
      <Breadcrumb pageName={t("h1")} description={t("lead")} />
      <CityPage
        namespace={NAMESPACE}
        problemCount={4}
        questionKeys={["q1", "q2", "q3", "q4"]}
        relatedHref="/integracao-de-sistemas"
      />
    </>
  );
}
