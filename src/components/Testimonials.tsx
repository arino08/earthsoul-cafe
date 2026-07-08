"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import { StarIcon } from "./icons";
import Reveal from "./Reveal";

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".testi-card", {
          y: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-[var(--terra)]/10 px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--sage)]">
            <span className="h-px w-8 bg-[var(--sage)]/40" />
            Community
            <span className="h-px w-8 bg-[var(--sage)]/40" />
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Word on the street
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {business.testimonials.map((t, i) => (
            <div
              key={i}
              className="testi-card flex flex-col justify-between rounded-3xl bg-white p-8 shadow-sm"
            >
              <div>
                <div className="flex gap-1 text-[var(--brand)]">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-6 text-lg font-medium leading-relaxed text-[var(--ink)]">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-8">
                <p className="font-semibold text-[var(--ink)]">{t.name}</p>
                <p className="text-sm text-[var(--ink)]/60">{t.area}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
