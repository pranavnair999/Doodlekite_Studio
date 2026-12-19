import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, PencilRuler } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { whatsappLink } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Get Started",
  description: "Tell us about your business and the design you need. We'll reply with the next steps.",
};

export default function GetStartedPage() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="grid-texture absolute inset-x-0 top-0 h-[26rem]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:pt-20">
        <div className="lg:pt-4">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Let&apos;s Create Something Great.</h1>
          <p className="mt-5 text-lg text-charcoal/75">Tell us a little about your business and what you need. We&apos;ll get back to you with the next steps.</p>
          <ul className="mt-8 space-y-5">
            {[
              { i: PencilRuler, t: "Share the basics", d: "Your business, your offer and the designs you need." },
              { i: Clock, t: `Delivery in about ${siteConfig.deliveryTime}`, d: "Subject to project complexity and confirmation." },
            ].map(({ i: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-peach text-terracotta-dark"><Icon size={22} /></span>
                <div><p className="font-semibold">{t}</p><p className="text-sm text-charcoal/70">{d}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappLink("Hi DoodleKite Studio! I'd like to start a design project.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5">
            <MessageCircle size={20} /> Prefer WhatsApp? Chat with us
          </a>
            <a href={`mailto:${siteConfig.email}?subject=Design%20enquiry`} className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal/20 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta-dark">
              <Mail size={20} /> Send an Email
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}