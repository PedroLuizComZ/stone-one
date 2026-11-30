"use client";

import { trackContact } from "@/lib/analytics";
import { useTranslations } from "next-intl";
import { useState } from "react";

const inputClasses =
  "border-stroke text-body-color focus:border-primary dark:text-body-color-dark dark:shadow-two dark:focus:border-primary w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none";

const projectTypeKeys = [
  "projectTypeSite",
  "projectTypeSystem",
  "projectTypeMobile",
  "projectTypeAI",
  "projectTypeOther",
] as const;

// SOS-017 R5 — optional on purpose (R5.2): a lost lead is worth more than a labelled one.
const heardFromKeys = [
  "heardFromGoogle",
  "heardFromAI",
  "heardFromInstagram",
  "heardFromLinkedIn",
  "heardFromReferral",
  "heardFromOther",
] as const;

const Contact = () => {
  const t = useTranslations("Contact");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [heardFrom, setHeardFrom] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Validação simplificada de email
  function validateEmail(email: string): boolean {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!name || !email || !message) {
      setError(t("errorRequired"));
      return;
    }
    if (!validateEmail(email)) {
      setError(t("errorEmail"));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          projectType: projectType ? t(projectType as any) : "",
          heardFrom: heardFrom ? t(heardFrom as any) : "",
          message,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        trackContact("contact_form_submit", "contact_form", {
          project_type: projectType || "not_selected",
          heard_from: heardFrom || "not_selected",
        });
        setSuccess(t("success"));
        setName("");
        setEmail("");
        setPhone("");
        setProjectType("");
        setHeardFrom("");
        setMessage("");
      } else {
        setError(data.error || t("errorGeneric"));
      }
    } catch {
      setError(t("errorConnection"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 lg:w-8/12 xl:w-7/12">
            <div
              className="shadow-three dark:bg-gray-dark mb-12 rounded-xs bg-white px-8 py-11 sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]"
              data-wow-delay=".15s
              "
            >
              <h2 className="mb-3 text-2xl font-bold text-black sm:text-3xl lg:text-2xl xl:text-3xl dark:text-white">
                {t("title")}
              </h2>
              <p className="text-body-color mb-12 text-base font-medium">
                {t("paragraph")}
              </p>
              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="mb-4 rounded bg-red-100 p-3 font-semibold text-red-600">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="mb-4 rounded bg-green-100 p-3 font-semibold text-green-700">
                    {success}
                  </div>
                )}
                <div className="-mx-4 flex flex-wrap">
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="name"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("nameLabel")}
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t("namePlaceholder")}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="email"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("emailLabel")}
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("emailPlaceholder")}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="phone"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("phoneLabel")}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("phonePlaceholder")}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="projectType"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("projectTypeLabel")}
                      </label>
                      <select
                        id="projectType"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className={inputClasses}
                      >
                        <option value="">{t("projectTypePlaceholder")}</option>
                        {projectTypeKeys.map((key) => (
                          <option key={key} value={key}>
                            {t(key)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label
                        htmlFor="heardFrom"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("heardFromLabel")}
                      </label>
                      <select
                        id="heardFrom"
                        value={heardFrom}
                        onChange={(e) => setHeardFrom(e.target.value)}
                        className={inputClasses}
                      >
                        <option value="">{t("heardFromPlaceholder")}</option>
                        {heardFromKeys.map((key) => (
                          <option key={key} value={key}>
                            {t(key)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label
                        htmlFor="message"
                        className="text-dark mb-3 block text-sm font-medium dark:text-white"
                      >
                        {t("messageLabel")}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        placeholder={t("messagePlaceholder")}
                        className={`${inputClasses} resize-none`}
                      ></textarea>
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <button
                      type="submit"
                      className="bg-primary shadow-submit hover:bg-primary/90 dark:shadow-submit-dark rounded-xs px-9 py-4 text-base font-medium text-white duration-300 disabled:opacity-50"
                      disabled={loading}
                    >
                      {loading ? t("sending") : t("submit")}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="w-full px-4 lg:w-4/12 xl:w-5/12">
            <div className="shadow-three dark:bg-gray-dark rounded-xs bg-white px-8 py-11 sm:p-[55px] lg:px-8 xl:p-[55px]">
              <h3 className="mb-6 text-xl font-bold text-black dark:text-white">
                {t("infoTitle")}
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-primary/10 mr-4 flex h-12 w-12 items-center justify-center rounded-full">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-primary"
                    >
                      <path
                        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-1 text-base font-semibold text-black dark:text-white">
                      {t("phoneTitle")}
                    </h4>

                    <a
                      href="tel:+5511973187541"
                      onClick={() => trackContact("phone_click", "contact_info")}
                      className="text-body-color dark:text-body-color-dark hover:text-primary text-base transition-colors"
                    >
                      +55 (11) 97318-7541
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 mr-4 flex h-12 w-12 items-center justify-center rounded-full">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-primary"
                    >
                      <path
                        d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-1 text-base font-semibold text-black dark:text-white">
                      {t("addressTitle")}
                    </h4>
                    <p className="text-body-color dark:text-body-color-dark text-base">
                      R. Onze de Junho, Centro, 289 AP 121
                    </p>
                    <p className="text-body-color dark:text-body-color-dark text-base">
                      Jundiaí, SP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
