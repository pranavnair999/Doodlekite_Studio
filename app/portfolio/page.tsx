import type { Metadata } from "next";
import Link from "next/link";
import PortfolioGrid from "@/components/PortfolioGrid";
import { Sparkle } from "@/components/Decor";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore creative design concepts across food, beauty, education, fashion, college events and local businesses.",
};

export default function PortfolioPage() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="grid-texture absolute inset-x-0 top-0 h-[28rem]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 lg:pt-20">
        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-peach px-4 py-2 text-xs font-semibold uppercase tracking-wide"><Sparkle className="h-3.5 w-3.5 text-terracotta" /> Our Work</p>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">Designs We&apos;ve Built for Local Businesses &amp; Events</h1>
          <p className="mt-5 text-lg text-charcoal/75">Explore creative concepts across food, beauty, education, fashion, and local businesses.</p>
        </header>
        <div className="mt-12"><PortfolioGrid /></div>
        <aside className="mx-auto mt-16 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-3xl border border-terracotta/20 bg-peach/60 p-7 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-bold">Need custom graphics for your business?</h2>
            <p className="mt-1 text-sm text-charcoal/75">Get 48-hour delivery on most projects.</p>
          </div>
          <Link href="/get-started" className="shrink-0 rounded-full bg-terracotta px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta-dark">Request a Quote</Link>
        </aside>
        <p className="mt-6 text-center text-xs text-charcoal/55">All projects shown are concept designs for fictional brands.</p>
      </div>
    </section>
  );
}
