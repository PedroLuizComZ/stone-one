import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const automationIcon = (
  <svg width="36" height="36" viewBox="0 0 24 24" className="fill-current">
    <path
      opacity="0.5"
      d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58z"
    />
    <path d="M12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
  </svg>
);

const chatbotIcon = (
  <svg width="36" height="36" viewBox="0 0 24 24" className="fill-current">
    <path
      opacity="0.5"
      d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
    />
    <circle cx="8" cy="10" r="1.5" fill="white" />
    <circle cx="12" cy="10" r="1.5" fill="white" />
    <circle cx="16" cy="10" r="1.5" fill="white" />
  </svg>
);

const integrationIcon = (
  <svg width="36" height="36" viewBox="0 0 24 24" className="fill-current">
    <path
      opacity="0.5"
      d="M19 1L20.09 3.91L23 5L20.09 6.09L19 9L17.91 6.09L15 5L17.91 3.91L19 1Z"
    />
    <path d="M9 3L11.25 8.75L17 11L11.25 13.25L9 19L6.75 13.25L1 11L6.75 8.75L9 3ZM19 15L20.09 17.91L23 19L20.09 20.09L19 23L17.91 20.09L15 19L17.91 17.91L19 15Z" />
  </svg>
);

const items = [
  { key: "item1", icon: automationIcon },
  { key: "item2", icon: chatbotIcon },
  { key: "item3", icon: integrationIcon },
] as const;

const AISection = () => {
  const t = useTranslations("AISection");

  return (
    <section
      id="ai"
      className="bg-primary/[.04] relative z-10 overflow-hidden py-16 md:py-20 lg:py-28 dark:bg-white/[.03]"
    >
      <div className="container">
        <div className="mx-auto mb-14 max-w-[720px] text-center">
          <span className="bg-primary/10 text-primary mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-semibold">
            {t("badge")}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl dark:text-white">
            {t("title")}
          </h2>
          <p className="text-body-color text-base leading-relaxed md:text-lg">
            {t("paragraph")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {items.map(({ key, icon }) => (
            <div
              key={key}
              className="shadow-three hover:shadow-one dark:bg-gray-dark dark:shadow-two dark:hover:shadow-gray-dark rounded-xs bg-white p-8 transition duration-300"
            >
              <div className="bg-primary/10 text-primary mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-md">
                {icon}
              </div>
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                {t(`${key}Title`)}
              </h3>
              <p className="text-body-color text-base leading-relaxed font-medium">
                {t(`${key}Text`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/90 inline-block rounded-xs px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out"
          >
            {t("cta")}
          </Link>
        </div>
      </div>

      <div className="absolute top-0 right-0 z-[-1] opacity-30 lg:opacity-60">
        <svg
          width="300"
          height="300"
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="250" cy="50" r="180" fill="url(#ai_grad_1)" />
          <defs>
            <linearGradient
              id="ai_grad_1"
              x1="70"
              y1="-130"
              x2="250"
              y2="230"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" stopOpacity="0.3" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default AISection;
