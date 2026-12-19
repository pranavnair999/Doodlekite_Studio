import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { whatsappLink, defaultWhatsAppMessage } from "@/lib/whatsapp";

const quick = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Get Started", href: "/get-started" },
  { label: "Services", href: "/#who-we-serve" },
];
const services = ["Posters", "Menus", "Social Media Graphics", "Catalogues", "Event Designs"];

export default function Footer() {
  const h = "mb-4 text-sm font-semibold text-white";
  const a = "text-sm text-cream/70 transition hover:text-white";
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/kite-icon.png" alt="" width={44} height={44} className="h-11 w-11" />
            <span className="text-xl font-bold text-white">{siteConfig.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">{siteConfig.tagline}</p>
        </div>
        <div>
          <h2 className={h}>Quick Links</h2>
          <ul className="space-y-2.5">{quick.map((l) => <li key={l.label}><Link href={l.href} className={a}>{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Services</h2>
          <ul className="space-y-2.5">{services.map((s) => <li key={s}><Link href="/#pricing" className={a}>{s}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Contact</h2>
          <ul className="space-y-3">
            <li>
              <a href={whatsappLink(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </li>
            <li><Link href="/get-started" className={`${a} inline-flex items-center gap-2`}><Send size={16} /> Send an enquiry</Link></li>
            <li>
              <a href={`mailto:${siteConfig.email}?subject=Design%20enquiry`} className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-charcoal">
                <Mail size={16} /> Send an Email
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-cream/60">
        © {siteConfig.year} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}