import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { routing } from "@/i18n/routing";
import { ogLocale, pageAlternates } from "@/lib/seo";
import { GoogleAnalytics } from "@next/third-parties/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Providers } from "../providers";
import "../../styles/index.css";

const inter = Inter({ subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL("https://stoneoneti.com"),
    title: {
      template: "%s | Stone One",
      default: t("defaultTitle"),
    },
    description: t("description"),
    alternates: pageAlternates(locale, ""),
    openGraph: {
      type: "website",
      siteName: "Stone One",
      locale: ogLocale(locale),
      title: t("defaultTitle"),
      description: t("description"),
      images: [{ url: "/images/og/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("description"),
      images: ["/images/og/og-image.png"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html suppressHydrationWarning lang={locale}>
      <body
        suppressHydrationWarning
        className={`bg-[#FCFCFC] dark:bg-black ${inter.className}`}
      >
        <JsonLd />
        <NextIntlClientProvider>
          <Providers>
            <Header />
            {children}
            <Footer />
            <WhatsAppCTA />
          </Providers>
        </NextIntlClientProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
