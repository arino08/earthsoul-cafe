"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";
import Magnetic from "./Magnetic";
import { StarIcon, ArrowDownIcon } from "./icons";
import Image from "next/image";

function LeafArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M120 280 C120 240 118 180 120 120" opacity="0.6" />
      <path className="leaf-sway" d="M120 180 C90 160 50 150 40 120 C30 90 60 80 90 100 C100 110 115 150 120 180" opacity="0.4" />
      <path className="leaf-sway" d="M120 150 C150 130 190 120 200 90 C210 60 180 50 150 70 C140 80 125 120 120 150" opacity="0.35" />
      <path className="leaf-sway" d="M120 220 C100 210 80 195 75 175 C70 155 90 155 105 170 C110 180 118 200 120 220" opacity="0.3" />
      <path className="leaf-sway" d="M120 200 C135 190 155 185 160 170 C165 155 150 155 140 165 C135 172 125 188 120 200" opacity="0.25" />
      <circle cx="70" cy="130" r="8" fill="var(--cream)" stroke="none" opacity="0.3" />
      <circle cx="170" cy="100" r="6" fill="var(--cream)" stroke="none" opacity="0.25" />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const run = contextSafe!(() => {
          gsap.set(".hero-title", { opacity: 1 });
          gsap.set(".hero-bg-text text", { strokeDasharray: 2000, strokeDashoffset: 2000 });
          
          gsap
            .timeline({ defaults: { ease: "power4.out" } })
            // Outline draw effect for massive background SVG
            .to(".hero-bg-text text", { strokeDashoffset: 0, duration: 2.5, ease: "power2.out" }, 0)
            .from(".hero-logo-container", { opacity: 0, scale: 0.85, y: 30, duration: 1.2 }, 0)
            .from(".hero-title", { y: 40, opacity: 0, duration: 1.1 }, 0.2)
            .from(".hero-fade", { y: 28, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.5)
            .from(".hero-art", { opacity: 0, scale: 0.92, duration: 1.2, ease: "power3.out" }, 0.5);
        });
        document.fonts.ready.then(run);

        // Continuous subtle animations
        gsap.to(".leaf-sway", {
          rotation: 3,
          transformOrigin: "bottom center",
          repeat: -1,
          yoyo: true,
          duration: 3,
          stagger: 0.5,
          ease: "sine.inOut",
        });

        gsap.to(".circular-text", {
          rotation: 360,
          repeat: -1,
          ease: "none",
          duration: 25,
        });

        // Scroll animations
        gsap.to(".hero-art", {
          yPercent: 24,
          rotate: -4,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });

        gsap.to(".hero-logo-container", {
          yPercent: -20,
          scale: 0.9,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });

        gsap.to(".hero-bg-text", {
          xPercent: -15,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-title", { opacity: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-32 sm:pt-40 z-0">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(96,108,56,0.06),transparent_60%)] -z-20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_20%,rgba(221,161,94,0.05),transparent_50%)] -z-20" />
      
      {/* Massive Background SVG Text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden -z-10">
        <svg
          viewBox="0 0 1200 400"
          className="hero-bg-text w-[250%] sm:w-[150%] text-[var(--brand)] opacity-[0.05]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <text 
            x="50%" 
            y="55%" 
            textAnchor="middle" 
            dominantBaseline="middle" 
            className="font-serif text-[280px] font-bold tracking-tighter uppercase"
          >
            EARTH SOUL
          </text>
        </svg>
      </div>

      <LeafArt className="hero-art pointer-events-none absolute -right-4 top-20 w-44 text-[var(--brand)]/30 sm:right-[6%] sm:top-28 sm:w-56 -z-10" />

      {/* Centerpiece Logo */}
      <div className="hero-logo-container relative mx-auto mb-10 flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56">
        {/* Rotating Circular Text SVG */}
        <svg viewBox="0 0 200 200" className="circular-text absolute inset-0 h-full w-full text-[var(--brand)]/80" fill="currentColor">
          <path id="textPath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" fill="none" />
          <text className="font-sans text-[15px] font-semibold tracking-[0.25em] uppercase">
            <textPath href="#textPath" startOffset="0%">
              EARTH SOUL CAFE • ORGANIC • NATURAL •
            </textPath>
          </text>
        </svg>
        {/* Actual Logo Image */}
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden shadow-xl shadow-[var(--brand)]/10 ring-4 ring-white">
          <Image
            src="/images/logo.png"
            alt="Earth Soul Cafe Logo"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="hero-title font-serif text-[11vw] font-semibold leading-[0.96] tracking-tight text-[var(--ink)] sm:text-7xl">
          Where nature
          <br />
          <em className="text-[var(--brand)]">meets nourishment</em>
        </h1>

        <p className="hero-fade mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[var(--ink)]/60">
          {business.description}
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <button className="flex items-center gap-2.5 rounded-full bg-[var(--brand)] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[var(--brand)]/25 transition-shadow hover:shadow-xl hover:shadow-[var(--brand)]/30 hover:bg-[var(--ink)]">
              Book a Table
            </button>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href="#menu"
              className="flex items-center gap-2 rounded-full border-2 border-[var(--ink)]/12 px-7 py-[15px] text-base font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)]/50 hover:text-[var(--brand)]"
            >
              View menu
              <ArrowDownIcon className="h-4 w-4" />
            </a>
          </Magnetic>
        </div>

        <div className="hero-fade mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-medium text-[var(--ink)]/55">
          {business.heroBadges.map((b, i) => (
            <span key={b} className="flex items-center gap-1.5">
              {i === 0 && <StarIcon className="h-3.5 w-3.5 text-[var(--brand)]" />}
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
