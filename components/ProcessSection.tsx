import { siteConfig } from "@/lib/config";
import Reveal from "./Reveal";

const steps = [
  { n: "01", title: "Share Your Requirements", text: "Tell us about your business, your offer, and the type of design you need." },
  { n: "02", title: "Get Your Design", text: "We create custom visual concepts tailored to your business and requirements." },
  { n: "03", title: "Approve & Launch", text: "Review your design, request reasonable revisions, and receive your final files ready to post or print." },
];

export default function ProcessSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
        <p className="mt-4 text-charcoal/75">Three simple steps from idea to ready-to-post design.</p>
      </Reveal>
      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <div aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-terracotta/40 md:block" />
        {steps.map((s, i) => (
          <li key={s.n}>
            <Reveal delay={i * 120} className="relative text-center md:px-4">
              <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-2xl font-extrabold text-white shadow-md ring-8 ring-cream">{s.n}</span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-charcoal/75">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-center text-sm text-charcoal/65">Target delivery is approximately {siteConfig.deliveryTime}, subject to project complexity and confirmation.</p>
    </section>
  );
}
