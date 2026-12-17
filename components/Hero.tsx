import Image from "next/image";
import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { Sparkle, Squiggle, KiteString } from "./Decor";

const badges = ["Cafes & Restaurants", "Home Bakers", "Beauty Salons", "Coaching Classes", "Boutiques", "College Events", "Small Businesses"];

const cards = [
  { src: "salon-offer.png", w: 279, h: 399, alt: "Concept salon discount poster", pos: "left-[40%] top-0 w-[29%] rotate-2 z-10", d: 250 },
  { src: "college-fest.png", w: 284, h: 419, alt: "Concept college technical fest poster", pos: "left-[70%] top-[4%] w-[29%] rotate-[5deg] z-10", d: 350 },
  { src: "cafe-poster.png", w: 361, h: 480, alt: "Concept cafe food promotion poster", pos: "left-0 top-[22%] w-[41%] -rotate-[4deg] z-20", d: 150 },
  { src: "bakery-catalogue.png", w: 290, h: 416, alt: "Concept bakery menu and catalogue", pos: "left-[41%] top-[41%] w-[34%] -rotate-2 z-30", d: 450 },
  { src: "social-promo.png", w: 221, h: 379, alt: "Concept social media story creative", pos: "left-[77%] top-[50%] w-[22%] rotate-[6deg] z-20", d: 550 },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="grid-texture absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <div>
          <p className="animate-rise inline-block rounded-full bg-peach px-4 py-2 text-xs font-semibold uppercase tracking-wide text-charcoal">
            Graphic Design for Local Businesses &amp; Events
          </p>
          <h1 className="animate-rise mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl" style={{ animationDelay: "80ms" }}>
            High-Impact Visuals That Get Your Business{" "}
            <span className="relative inline-block text-terracotta">
              Noticed.
              <Squiggle className="absolute -bottom-2 left-0 w-full text-terracotta/70" />
            </span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg" style={{ animationDelay: "160ms" }}>
            Custom posters, price lists, social media graphics, catalogues, and event flyers for cafes, salons, coaching classes, boutiques, home bakers, and college events.
          </p>
          <p className="animate-rise mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ animationDelay: "220ms" }}>
            <Clock size={18} className="text-terracotta" /> 48-hour delivery. Affordable flat rates.
          </p>

          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
            <Link href="/portfolio" className="rounded-full bg-terracotta px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-md">See Our Portfolio</Link>
            <Link href="/get-started" className="rounded-full border-2 border-terracotta px-7 py-3 text-base font-semibold text-terracotta-dark transition hover:-translate-y-0.5 hover:bg-terracotta hover:text-white">Start a Project</Link>
          </div>

          <ul className="animate-rise mt-8 flex max-w-xl flex-wrap gap-2" style={{ animationDelay: "340ms" }} aria-label="Who we design for">
            {badges.map((b) => (
              <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-white/80 px-3 py-1.5 text-xs font-medium sm:text-sm">
                <Check size={14} className="text-terracotta" /> {b}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="relative mx-auto aspect-square w-full max-w-[560px] lg:aspect-[1/1.02]">
            <div aria-hidden className="absolute inset-[6%] rounded-[2.5rem] bg-peach/70" />
            <Sparkle className="animate-float absolute -left-1 top-[4%] z-0 h-7 w-7 text-terracotta" />
            <KiteString className="absolute -bottom-2 left-[2%] h-24 w-40 text-terracotta/60" />
            {cards.map((c) => (
              <div key={c.src} className={`animate-rise absolute ${c.pos}`} style={{ animationDelay: `${c.d}ms` }}>
                <Image
                  src={`/images/portfolio/${c.src}`}
                  alt={c.alt}
                  width={c.w}
                  height={c.h}
                  sizes="(min-width:1024px) 220px, 40vw"
                  priority
                  className="h-auto w-full rounded-xl shadow-[0_14px_34px_-10px_rgba(36,32,29,0.35)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03]"
                />
              </div>
            ))}
            <span className="absolute bottom-[1%] left-[34%] z-40 rotate-[-4deg] rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-cream shadow-lg">Concept designs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
