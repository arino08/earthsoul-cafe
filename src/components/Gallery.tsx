"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import Image from "next/image";

const images = [
  "/images/storefront.png",
  "/images/cafe-1.png",
  "/images/cafe-2.png",
  "/images/cafe-3.png",
  "/images/cafe-4.png",
];

// Duplicate three times to ensure there is a long enough track so the user never sees empty space
const galleryItems = [...images, ...images, ...images];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scroll-triggered scrub that moves just enough to feel infinite, but leaves plenty of track
        gsap.to(".gallery-track", {
          xPercent: -33.33,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1, // Smooth scrubbing
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="overflow-hidden bg-[var(--ink)] py-16 sm:py-24">
      <div className="mx-auto mb-12 max-w-6xl px-5 text-center">
        <h2 className="font-serif text-3xl font-semibold text-[var(--cream)] sm:text-4xl">
          The Earth Soul Vibe
        </h2>
      </div>
      <div className="gallery-track flex w-max gap-4 px-[5vw]">
        {galleryItems.map((src, i) => (
          <div
            key={i}
            className={`relative w-[280px] shrink-0 overflow-hidden rounded-2xl sm:w-[380px] ${
              i % 2 ? "aspect-[4/5] -translate-y-6" : "aspect-square translate-y-6"
            }`}
          >
            <Image 
              src={src} 
              alt="Gallery image" 
              fill 
              sizes="(max-width: 640px) 280px, 380px"
              className="object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
        ))}
      </div>
    </section>
  );
}
