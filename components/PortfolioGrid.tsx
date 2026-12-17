"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { filters, projects, type FilterKey } from "@/lib/portfolio";

export default function PortfolioGrid() {
  const [active, setActive] = useState<"all" | FilterKey>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = active === "all" ? projects : projects.filter((p) => p.filters.includes(active));
  const current = openIndex !== null ? visible[openIndex] : null;

  const close = useCallback(() => { setOpenIndex(null); lastFocus.current?.focus(); }, []);
  const step = useCallback((d: number) => setOpenIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [openIndex, close, step]);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2.5">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${active === f.key ? "border-terracotta bg-terracotta text-white shadow-sm" : "border-beige bg-white hover:border-terracotta hover:text-terracotta-dark"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>

      {visible.length === 0 ? (
        <p className="mt-14 text-center text-charcoal/70">No projects in this category yet. Check back soon.</p>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Open preview: ${p.title} for ${p.brand}`}
                onClick={(e) => { lastFocus.current = e.currentTarget; setOpenIndex(i); }}
                className="group block h-full w-full overflow-hidden rounded-3xl border border-beige bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative aspect-square bg-beige/60">
                  <Image
                    src={p.image}
                    alt={`${p.title} concept for ${p.brand}`}
                    fill
                    sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 90vw"
                    className={`transition duration-500 group-hover:scale-[1.03] ${p.fit === "cover" ? "object-cover" : "object-contain p-5"}`}
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-medium text-cream">Concept</span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-terracotta-dark">{p.category}</p>
                  <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                  <p className="text-sm font-medium text-charcoal/60">{p.brand}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{p.description}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4" onClick={close}>
          <div role="dialog" aria-modal="true" aria-label={`${current.title} – ${current.brand}`} onClick={(e) => e.stopPropagation()} className="relative grid max-h-[92vh] w-full max-w-4xl overflow-auto rounded-3xl bg-cream shadow-2xl md:grid-cols-[1.2fr_1fr]">
            <div className="flex items-center justify-center bg-beige/70 p-6">
              <Image src={current.image} alt={`${current.title} concept for ${current.brand}`} width={current.width} height={current.height} sizes="(min-width:768px) 480px, 90vw" className="h-auto max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-lg" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-wide text-terracotta-dark">{current.category}</p>
              <h3 className="mt-2 text-2xl font-bold">{current.title}</h3>
              <p className="text-sm font-medium text-charcoal/60">{current.brand}</p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{current.description}</p>
              <p className="mt-4 rounded-xl bg-peach/70 px-4 py-3 text-xs text-charcoal/80">Concept design for a fictional brand, created to show our style.</p>
              <Link href="/get-started" onClick={() => setOpenIndex(null)} className="mt-6 inline-flex w-fit rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark">Get a design like this</Link>
            </div>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close preview" className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"><X size={20} /></button>
            {visible.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"><ChevronLeft size={20} /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next project" className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow md:right-[calc(45%+0.75rem)]"><ChevronRight size={20} /></button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
