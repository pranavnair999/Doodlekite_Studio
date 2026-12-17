import { siteConfig } from "./config";

/** Builds a WhatsApp link. Works even before you add your number (opens WhatsApp's contact picker). */
export function whatsappLink(message?: string) {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return digits ? `https://wa.me/${digits}${text}` : `https://wa.me/${text}`;
}

export const defaultWhatsAppMessage =
  "Hi DoodleKite Studio! I'd like to know more about your design services.";
