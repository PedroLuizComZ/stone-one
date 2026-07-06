import { useTranslations } from "next-intl";
import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";

const technologies = [
  { name: "React", logo: "/images/tech/react.svg" },
  { name: "Next.js", logo: "/images/tech/nextjs.svg", darkInvert: true },
  { name: "Node.js", logo: "/images/tech/nodejs.svg" },
  { name: "TypeScript", logo: "/images/tech/typescript.svg" },
  { name: "Python", logo: "/images/tech/python.svg" },
  { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
  { name: "MySQL", logo: "/images/tech/mysql.svg" },
  { name: "Docker", logo: "/images/tech/docker.svg" },
  { name: "AWS", logo: "/images/tech/amazonwebservices.svg", darkInvert: true },
  { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg" },
];

const TechStack = () => {
  const t = useTranslations("TechStack");

  return (
    <section id="tech" className="bg-primary/[.04] py-16 md:py-20 lg:py-28 dark:bg-white/[.03]">
      <div className="container">
        <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="shadow-three dark:bg-gray-dark dark:shadow-two flex flex-col items-center justify-center gap-3 rounded-xs bg-white px-4 py-8 transition duration-300 hover:-translate-y-1"
            >
              <Image
                src={tech.logo}
                alt={tech.name}
                width={48}
                height={48}
                className={`h-12 w-12 object-contain ${
                  tech.darkInvert ? "dark:invert" : ""
                }`}
              />
              <span className="text-body-color text-sm font-semibold dark:text-white/80">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
