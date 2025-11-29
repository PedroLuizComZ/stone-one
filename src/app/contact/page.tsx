import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato | Stone One",
  description: "Entre em contato com a Stone One para solicitar um orçamento ou tirar suas dúvidas.",
  // other metadata
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contato"
        description="Estamos prontos para transformar sua ideia em realidade. Entre em contato conosco e solicite um orçamento personalizado."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
