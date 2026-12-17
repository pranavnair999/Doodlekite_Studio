import { MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsAppMessage } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl sm:px-5 sm:py-3.5"
    >
      <MessageCircle size={24} />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
