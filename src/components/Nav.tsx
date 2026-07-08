"use client";

import { useRef, useState, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import Image from "next/image";

const links = [
  { href: "#story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#features", label: "Why Us" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(() => {
    gsap.from(ref.current, { y: -60, opacity: 0, duration: 0.6, ease: "power2.out" });
  }, { scope: ref });

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[var(--cream)]/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="Earth Soul Cafe" width={36} height={36} className="rounded-full" />
          <span className="font-serif text-xl font-semibold tracking-tight text-[var(--ink)]">
            {business.name}
          </span>
        </a>
        <nav className="hidden gap-7 text-sm font-medium text-[var(--ink)]/70 sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-[var(--brand)]">
              {l.label}
            </a>
          ))}
        </nav>
        <button className="flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-105 active:scale-95">
          Book a Table
        </button>
      </div>
    </header>
  );
}
