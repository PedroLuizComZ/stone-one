"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useTranslations } from "next-intl";

export const WHATSAPP_NUMBER = "5511973187541";

export default function WhatsAppCTA() {
  const t = useTranslations("WhatsApp");
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("message"))}`;

  const handleClick = () => {
    if (process.env.NEXT_PUBLIC_GA_ID) {
      sendGAEvent("event", "whatsapp_click", { source: "floating_button" });
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={t("ariaLabel")}
      className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-green-600"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M20.52 3.48A11.8 11.8 0 0012 0C5.37 0 .02 5.37.02 12c0 2.11.55 4.15 1.6 5.95L0 24l6.22-1.63A12 12 0 0012 24c6.63 0 12-5.37 12-12 0-3.18-1.24-6.18-3.48-8.52zM12 22c-1.83 0-3.63-.5-5.2-1.45l-.37-.22-3.7.97.99-3.61-.24-.38A10.03 10.03 0 012 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10zm5.36-6.67c-.29-.15-1.7-.84-1.97-.94-.26-.1-.45-.15-.64.15-.19.29-.74.94-.9 1.12-.17.19-.33.21-.62.07-.29-.15-1.22-.45-2.32-1.44-.86-.76-1.44-1.7-1.61-1.98-.17-.29-.02-.45.13-.6.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.13-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.48h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.42s1.02 2.81 1.16 3.01c.14.19 2 3.05 4.85 4.28.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.07 1.7-.7 1.95-1.38.24-.67.24-1.25.17-1.38-.07-.12-.26-.19-.55-.34z" />
      </svg>
    </a>
  );
}
