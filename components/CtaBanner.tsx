import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { whatsappLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";

export default function CtaBanner() {
  return (
    <section className="px-5 pb-20 sm:px-8">
      <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-charcoal px-6 py-14 text-center text-cream sm:px-12">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to make your business look its best?</h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/80">Tell us what you need. We&apos;ll reply with the next steps and a clear quote.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/get-started" className="rounded-full bg-terracotta px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta-dark">Start a Project</Link>
          <a href={whatsappLink("Hi DoodleKite Studio! I'd like a quote for a design project.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-cream/60 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-charcoal">
            <MessageCircle size={20} /> Chat on WhatsApp
          </a>
          <a href={`mailto:${siteConfig.email}?subject=Design%20enquiry`} className="inline-flex items-center gap-2 rounded-full border-2 border-cream/60 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-charcoal">
            <Mail size={20} /> Send an Email
          </a>
        </div>
      </Reveal>
    </section>
  );
}