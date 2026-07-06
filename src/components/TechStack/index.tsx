import { useTranslations } from "next-intl";
import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";

const aiSparkles = (
  <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
    <path
      opacity="0.5"
      d="M19 1L20.09 3.91L23 5L20.09 6.09L19 9L17.91 6.09L15 5L17.91 3.91L19 1ZM19 15L20.09 17.91L23 19L20.09 20.09L19 23L17.91 20.09L15 19L17.91 17.91L19 15Z"
    />
    <path d="M9 3L11.25 8.75L17 11L11.25 13.25L9 19L6.75 13.25L1 11L6.75 8.75L9 3Z" />
  </svg>
);

type Tech = { name: string; logo: string; darkInvert?: boolean };

const categories: { key: string; techs: Tech[] }[] = [
  {
    key: "web",
    techs: [
      { name: "React", logo: "/images/tech/react.svg" },
      { name: "Next.js", logo: "/images/tech/nextjs.svg", darkInvert: true },
      { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg" },
    ],
  },
  {
    key: "backend",
    techs: [
      { name: "Node.js", logo: "/images/tech/nodejs.svg" },
      { name: "Python", logo: "/images/tech/python.svg" },
      { name: "TypeScript", logo: "/images/tech/typescript.svg" },
    ],
  },
  {
    key: "mobile",
    techs: [{ name: "React Native", logo: "/images/tech/react.svg" }],
  },
  {
    key: "data",
    techs: [
      { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
      { name: "MySQL", logo: "/images/tech/mysql.svg" },
    ],
  },
  {
    key: "cloud",
    techs: [
      {
        name: "AWS",
        logo: "/images/tech/amazonwebservices.svg",
        darkInvert: true,
      },
      { name: "Docker", logo: "/images/tech/docker.svg" },
    ],
  },
  {
    key: "ai",
    techs: [],
  },
];

const TechStack = () => {
  const t = useTranslations("TechStack");

  return (
    <section
      id="tech"
      className="bg-primary/[.04] py-16 md:py-20 lg:py-28 dark:bg-white/[.03]"
    >
      <div className="container">
        <SectionTitle title={t("title")} paragraph={t("paragraph")} center />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ key, techs }) => (
            <div
              key={key}
              className="shadow-three dark:bg-gray-dark dark:shadow-two rounded-xs bg-white p-8 transition duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 flex min-h-[44px] items-center gap-4">
                {techs.length > 0 ? (
                  techs.map((tech) => (
                    <span
                      key={tech.name}
                      className="flex flex-col items-center gap-1"
                    >
                      <Image
                        src={tech.logo}
                        alt={tech.name}
                        title={tech.name}
                        width={32}
                        height={32}
                        className={`h-8 w-8 object-contain ${
                          tech.darkInvert ? "dark:invert" : ""
                        }`}
                      />
                      <span className="text-body-color text-[10px] font-medium">
                        {tech.name}
                      </span>
                    </span>
                  ))
                ) : (
                  <span className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-md">
                    {aiSparkles}
                  </span>
                )}
              </div>
              <h3 className="mb-3 text-xl font-bold text-black dark:text-white">
                {t(`${key}.title`)}
              </h3>
              <p className="text-body-color text-base leading-relaxed font-medium">
                {t(`${key}.text`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
