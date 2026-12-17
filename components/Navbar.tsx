"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ctaLink, navLinks, siteConfig } from "@/lib/config";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-terracotta-dark ${pathname === href ? "text-terracotta-dark" : "text-charcoal"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-beige/80 bg-cream/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={close} aria-label={`${siteConfig.name} – home`}>
          <Image src="/images/logo.png" alt={siteConfig.name} width={945} height={330} priority className="h-11 w-auto sm:h-12" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}><Link href={l.href} className={linkClass(l.href)}>{l.label}</Link></li>
          ))}
          <li className="ml-3">
            <Link href={ctaLink.href} className="inline-flex rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-md">
              {ctaLink.label}
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige bg-white text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div id="mobile-menu" className={`grid overflow-hidden border-beige/80 bg-cream transition-[grid-template-rows] duration-300 lg:hidden ${open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"}`}>
        <ul className="min-h-0 overflow-hidden px-5">
          <li className="h-2" />
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} tabIndex={open ? 0 : -1} className="block rounded-xl px-3 py-3 text-base font-medium hover:bg-peach/60">{l.label}</Link>
            </li>
          ))}
          <li className="py-4">
            <Link href={ctaLink.href} onClick={close} tabIndex={open ? 0 : -1} className="block rounded-full bg-terracotta px-5 py-3 text-center font-semibold text-white">{ctaLink.label}</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
