"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

const LINKS = [
  { href: "/orchards", label: "The Orchards" },
  { href: "/apples", label: "Our Apples" },
  { href: "/journey", label: "The Journey" },
  { href: "/order", label: "Order a Carton" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] flex items-center justify-between px-6 py-7 transition-[background,padding] duration-500 sm:px-10 lg:px-16 ${
        scrolled
          ? "bg-ink/85 py-4 backdrop-blur-md border-b border-gold/25"
          : "py-7"
      }`}
    >
      <Link
        href="/"
        className="flex items-baseline gap-2.5 font-display text-[19px] tracking-[0.18em] text-paper"
      >
        ZEDEPPA! <small className="font-arabic text-sm text-gold">زيدويبًا</small>
      </Link>

      <nav aria-label="Primary" className="hidden gap-6 md:flex lg:gap-10">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group relative pb-1 text-[11px] font-light uppercase tracking-[0.26em] text-paper/90 [text-shadow:0_1px_8px_rgba(11,21,38,0.6)]"
          >
            {link.label}
            <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-gold transition-[width] duration-300 group-hover:w-full" />
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <Link
          href="/order"
          aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
          className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-paper/90 md:flex"
        >
          Cart
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-ink">
            {count}
          </span>
        </Link>

        <button
          type="button"
          className="text-paper md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="block text-[11px] uppercase tracking-[0.26em]">
            {menuOpen ? "Close" : "Menu"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-gold/25 bg-ink/95 px-6 py-6 backdrop-blur-md md:hidden"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[12px] uppercase tracking-[0.26em] text-paper/90"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/order"
            onClick={() => setMenuOpen(false)}
            className="py-3 text-[12px] uppercase tracking-[0.26em] text-gold"
          >
            Cart ({count})
          </Link>
        </nav>
      )}
    </header>
  );
}
