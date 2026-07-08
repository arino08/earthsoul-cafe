"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import { Icon } from "./icons";

export default function Features() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".why-reveal", {
          y: 40,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        });

        gsap.utils.toArray<HTMLElement>(".why-num").forEach((el) => {
          const target = Number(el.dataset.value ?? 0);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
            onUpdate: () => {
              el.innerText = Math.round(obj.v).toString();
            },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="features" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
        <div className="lg:w-1/2">
          <p className="why-reveal flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--sage)]">
            <span className="h-px w-8 bg-[var(--sage)]/40" />
            Why Earth Soul
          </p>
          <h2 className="why-reveal mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-6xl">
            More than just a café
          </h2>
          <div className="why-reveal mt-12 grid grid-cols-3 gap-6 border-t border-[var(--ink)]/10 pt-10">
            {business.stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-4xl font-semibold text-[var(--brand)] sm:text-5xl">
                  <span className="why-num" data-value={s.value}>
                    0
                  </span>
                  {s.suffix}
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wider text-[var(--ink)]/55 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8 lg:w-1/2">
          {business.features.map((f) => (
            <div key={f.title} className="why-reveal flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-[var(--brand)]">
                <Icon name={f.icon} className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--ink)] sm:text-xl">{f.title}</h3>
                <p className="mt-1.5 leading-relaxed text-[var(--ink)]/60">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
