"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business } from "@/data/business";

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Initial SVG setup
        gsap.set(".scene-1", { opacity: 1, scale: 1 });
        gsap.set(".scene-2, .scene-3", { opacity: 0, scale: 0.95 });
        gsap.set(".draw-path", { strokeDasharray: 400, strokeDashoffset: 400 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=300%",
            scrub: 0.6,
            pin: true,
          },
          defaults: { ease: "power2.inOut" },
        });

        // Step 1: Draw scene 1
        tl.to(".hiw-bar", { scaleY: 1, ease: "none", duration: 6 }, 0);
        tl.to(".scene-1 .draw-path", { strokeDashoffset: 0, duration: 1.5 }, 0);

        const step = (n: number, at: number) => {
          // Highlight text
          tl.to(".hiw-step", { opacity: 0.3, x: 0, duration: 0.4 }, at)
            .to(`.hiw-step-${n}`, { opacity: 1, x: 8, duration: 0.4 }, at);
            
          // Switch Scene
          tl.to(`.scene-${n - 1}`, { opacity: 0, scale: 0.95, duration: 0.4 }, at)
            .to(`.scene-${n}`, { opacity: 1, scale: 1, duration: 0.4 }, at + 0.2)
            .to(`.scene-${n} .draw-path`, { strokeDashoffset: 0, duration: 1.2 }, at + 0.2);
        };
        
        step(2, 2.0);
        step(3, 4.0);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-[var(--cream)] leaf-pattern">
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center gap-8 px-5 py-16 sm:flex-row sm:items-center sm:gap-16">
        <div className="sm:w-1/2">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--sage)]">
            <span className="h-px w-8 bg-[var(--sage)]/40" />
            Our Story
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-6xl">
            Soul food, in <em className="text-[var(--brand)]">three steps</em>
          </h2>

          <div className="mt-8 flex gap-5 sm:mt-12">
            <div className="relative w-px self-stretch bg-[var(--ink)]/10">
              <div className="hiw-bar absolute inset-0 origin-top scale-y-0 bg-[var(--brand)]" />
            </div>
            <ol className="space-y-6 sm:space-y-8">
              {business.story.map((s, i) => (
                <li key={s.title} className={`hiw-step hiw-step-${i + 1} ${i === 0 ? "" : "opacity-30"}`}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-sm italic text-[var(--brand)]">0{i + 1}</span>
                    <h3 className="text-lg font-semibold text-[var(--ink)] sm:text-xl">{s.title}</h3>
                  </div>
                  <p className="mt-1 pl-8 text-sm leading-relaxed text-[var(--ink)]/60 sm:text-[15px]">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex justify-center sm:w-1/2">
          <div className="relative aspect-square w-[280px] sm:w-[420px] overflow-visible flex items-center justify-center">
            
            <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible drop-shadow-xl" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              
              {/* Scene 1: Menu Exploration */}
              <g className="scene-1 text-[var(--ink)]" style={{ transformOrigin: "center" }}>
                {/* Menu board */}
                <rect x="50" y="20" width="100" height="150" rx="8" className="draw-path text-[var(--brand)]" strokeWidth="3" fill="var(--cream)" />
                <path d="M70 50 h60" className="draw-path" />
                <path d="M70 70 h40" className="draw-path" strokeOpacity="0.5" />
                <path d="M70 100 h60" className="draw-path" />
                <path d="M70 120 h30" className="draw-path" strokeOpacity="0.5" />
                {/* Coffee Cup overlay */}
                <path d="M110 110 c0 20 -10 30 -30 30 c-20 0 -30 -10 -30 -30 v-20 h60 v20 z" fill="var(--cream)" className="draw-path" strokeWidth="3" />
                <path d="M140 100 c10 0 10 20 0 20" className="draw-path" strokeWidth="3" />
                <path d="M80 70 q5 -10 0 -20" className="draw-path text-[var(--warm)]" strokeWidth="2" />
                <path d="M95 75 q5 -10 0 -20" className="draw-path text-[var(--warm)]" strokeWidth="2" />
              </g>

              {/* Scene 2: Book a Table */}
              <g className="scene-2 text-[var(--ink)]" style={{ transformOrigin: "center" }}>
                {/* Calendar / Table graphic */}
                <rect x="40" y="40" width="120" height="120" rx="16" className="draw-path text-[var(--brand)]" strokeWidth="3" fill="var(--cream)" />
                <path d="M40 80 h120" className="draw-path" />
                <path d="M70 30 v20" className="draw-path text-[var(--warm)]" strokeWidth="4" />
                <path d="M130 30 v20" className="draw-path text-[var(--warm)]" strokeWidth="4" />
                {/* Checkmark in a circle */}
                <circle cx="100" cy="120" r="24" className="draw-path" fill="var(--cream)" />
                <path d="M88 120 l8 8 l16 -16" className="draw-path text-[var(--brand)]" strokeWidth="3" />
              </g>

              {/* Scene 3: Crafting */}
              <g className="scene-3 text-[var(--ink)]" style={{ transformOrigin: "center" }}>
                {/* Cloche / Pan / Fire */}
                <path d="M30 150 h140" className="draw-path text-[var(--ink)]" strokeWidth="4" />
                <path d="M45 150 c0 -40 25 -80 55 -80 c30 0 55 40 55 80" className="draw-path text-[var(--brand)]" strokeWidth="3" fill="var(--cream)" />
                <path d="M100 70 v-15" className="draw-path" strokeWidth="3" />
                <path d="M85 55 h30" className="draw-path" strokeWidth="3" />
                {/* Leaves inside */}
                <path d="M100 135 c-10 -15 -20 -10 -20 -30 c15 0 20 15 20 30 z" className="draw-path text-[var(--sage)]" fill="currentColor" fillOpacity="0.2" />
                <path d="M100 135 c15 -20 30 -15 30 -35 c-20 0 -30 15 -30 35 z" className="draw-path text-[var(--brand)]" fill="currentColor" fillOpacity="0.2" />
                {/* Sparkles */}
                <path d="M35 90 l6 6 m0 -6 l-6 6" className="draw-path text-[var(--warm)]" />
                <path d="M155 70 l6 6 m0 -6 l-6 6" className="draw-path text-[var(--warm)]" />
              </g>

            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
