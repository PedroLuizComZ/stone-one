import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import AISection from "@/components/AISection";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import CtaSection from "@/components/CtaSection";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import { setRequestLocale } from "next-intl/server";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <AISection />
      <Process />
      <AboutSectionOne />
      <AboutSectionTwo />
      <TechStack />
      <Pricing />
      <FAQ />
      <CtaSection />
      <Contact />
    </>
  );
}
