import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nós | Stone One",
  description: "Conheça a Stone One, especialistas em desenvolvimento de software de alta qualidade.",
  // other metadata
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Sobre Nós"
        description="Somos especialistas em transformar ideias em soluções digitais inovadoras. Com anos de experiência, oferecemos desenvolvimento de sites, sistemas, aplicativos e serviços personalizados."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
