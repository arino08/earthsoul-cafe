"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import { PinIcon, ClockIcon, ArrowRightIcon } from "./icons";
import Reveal from "./Reveal";

export default function Visit() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".visit-img", {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="visit" className="overflow-hidden bg-[var(--ink)] px-5 py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
        <div className="lg:w-1/2">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--brand-light)]">
              <span className="h-px w-8 bg-[var(--brand-light)]/40" />
              Visit us
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-[var(--cream)] sm:text-6xl">
              Drop by for a <em className="text-[var(--brand-light)]">brew</em>
            </h2>
          </Reveal>

          <div className="mt-12 space-y-8 border-l border-white/10 pl-6 sm:mt-16 sm:space-y-12 sm:pl-8">
            <Reveal delay={0.1}>
              <div className="flex gap-4 sm:gap-6">
                <PinIcon className="mt-1 h-6 w-6 shrink-0 text-[var(--brand-light)]" />
                <div>
                  <h3 className="text-lg font-semibold text-white">Location</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{business.address}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(business.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-light)] transition-colors hover:text-white"
                  >
                    Get directions
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex gap-4 sm:gap-6">
                <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-[var(--brand-light)]" />
                <div>
                  <h3 className="text-lg font-semibold text-white">Hours</h3>
                  <div className="mt-2 space-y-1 text-white/70">
                    {business.hours.map((h) => (
                      <p key={h.days} className="flex justify-between gap-8">
                        <span>{h.days}</span>
                        <span>{h.time}</span>
                      </p>
                    ))}
                  </div>
                  <p className="mt-4 inline-block rounded-full bg-[var(--brand)]/20 px-3 py-1 text-xs font-medium text-[var(--brand-light)]">
                    {business.openNote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-3xl lg:w-1/2">
          <div
            className="visit-img absolute -inset-y-12 inset-x-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/cafe-2.png')" }}
          />
        </div>
      </div>
    </section>
  );
}
