import Link from "next/link";
import { BookOpen, CalendarDays, FileText, Megaphone, PenTool, Smartphone, type LucideIcon } from "lucide-react";
import { pricing, pricingCurrencyNote } from "@/lib/config";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = { megaphone: Megaphone, file: FileText, phone: Smartphone, book: BookOpen, calendar: CalendarDays, pen: PenTool };

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, Affordable Pricing</h2>
          <p className="mt-4 text-charcoal/75">Flat rates per design, so you always know what you&apos;re paying before we start.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <Reveal key={p.title} delay={(i % 3) * 80}>
                <article className="flex h-full flex-col rounded-3xl border border-beige bg-cream p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-peach text-terracotta-dark"><Icon size={22} /></span>
                  <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">{p.description}</p>
                  <p className="mt-6 border-t border-beige pt-4 text-sm text-charcoal/70">
                    {p.price ? <>Starting from <span className="ml-1 text-2xl font-bold text-charcoal">{p.price}</span></> : <span className="font-semibold text-charcoal">Ask for a quote</span>}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link href="/get-started" className="inline-flex rounded-full bg-terracotta px-8 py-3.5 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-md">Get a Custom Quote</Link>
          <p className="mt-4 text-sm text-charcoal/65">{pricingCurrencyNote}</p>
        </div>
      </div>
    </section>
  );
}
