import { Coffee, Scissors, GraduationCap, PartyPopper } from "lucide-react";
import Reveal from "./Reveal";

const cards = [
  { icon: Coffee, title: "Cafes & Bakers", bg: "bg-peach text-charcoal", chip: "bg-white/70 text-terracotta-dark", items: ["Promotional posters", "Menu designs", "Product catalogues", "Launch offers"] },
  { icon: Scissors, title: "Salons & Boutiques", bg: "bg-beige text-charcoal", chip: "bg-white/70 text-terracotta-dark", items: ["Service price lists", "Discount posters", "New collection promotions", "Social media creatives"] },
  { icon: GraduationCap, title: "Coaching & Classes", bg: "bg-white text-charcoal border border-beige", chip: "bg-peach text-terracotta-dark", items: ["Admission flyers", "Course advertisements", "Workshop posters", "Educational creatives"] },
  { icon: PartyPopper, title: "College Fests & Small Businesses", bg: "bg-charcoal text-cream", chip: "bg-terracotta text-white", items: ["Event posters", "Fest announcements", "Promotional creatives", "Brand graphics"] },
];

export default function ServiceCards() {
  return (
    <section id="who-we-serve" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Who We Serve</h2>
        <p className="mt-4 text-charcoal/75">Tailored graphics for every local business. Find your category and see what we can design for you.</p>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <article className={`h-full rounded-3xl p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${c.bg}`}>
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${c.chip}`}><c.icon size={24} /></span>
              <h3 className="mt-5 text-xl font-bold leading-snug">{c.title}</h3>
              <ul className="mt-4 space-y-2 text-sm opacity-90">
                {c.items.map((it) => (
                  <li key={it} className="flex items-start gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />{it}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
