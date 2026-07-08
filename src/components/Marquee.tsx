"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import { SparkIcon } from "./icons";

export default function Marquee({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const words = [
    ...business.menu.map((c) => c.items.find((i) => i.tag === "bestseller")?.name ?? c.items[0].name),
    "100% Organic",
    "Farm-to-fork",
    "Soul-warming",
    business.tagline,
  ];

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".marquee-track", {
          xPercent: -50,
          repeat: -1,
          duration: 28,
          ease: "none",
        });
      });
    },
    { scope: ref },
  );

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={`whitespace-nowrap px-6 font-serif text-2xl sm:text-3xl ${i % 2 ? "italic" : ""}`}>{w}</span>
          <SparkIcon className="h-4 w-4 shrink-0 text-[var(--brand)]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className={`overflow-hidden border-y py-5 ${
        dark
          ? "border-white/10 bg-[var(--ink)] text-[var(--cream)]/90"
          : "border-[var(--ink)]/10 bg-[var(--cream)] text-[var(--ink)]/80"
      }`}
    >
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
