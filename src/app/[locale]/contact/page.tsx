import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("contact.title"),
    description: t("contact.description"),
    alternates: pageAlternates(locale, "/contact"),
    openGraph: {
      locale: ogLocale(locale),
      title: t("contact.title"),
      description: t("contact.description"),
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ContactPage");

  return (
    <>
      <Breadcrumb pageName={t("title")} description={t("description")} />
      <Contact />
    </>
  );
}
