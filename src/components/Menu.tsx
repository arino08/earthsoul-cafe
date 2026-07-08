"use client";

import { useState, useRef, useCallback } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { business, type MenuItem } from "@/data/business";
import Reveal from "./Reveal";
import { Icon } from "./icons";

function VegMark({ veg }: { veg?: boolean }) {
  if (veg === undefined) return null;
  const color = veg ? "border-green-700 text-green-700" : "border-red-700 text-red-700";
  return (
    <span className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-2 ${color}`} title={veg ? "Veg" : "Non-veg"}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
    </span>
  );
}

function Tag({ tag }: { tag?: MenuItem["tag"] }) {
  if (!tag) return null;
  return (
    <span className="rounded-full bg-[var(--brand)]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--brand)]">
      {tag}
    </span>
  );
}

export default function Menu() {
  const [active, setActive] = useState(0);
  const category = business.menu[active];
  const gridRef = useRef<HTMLDivElement>(null);

  const animateItems = useCallback(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll(".menu-card");
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" }
    );
  }, []);

  useGSAP(() => {
    animateItems();
  }, { scope: gridRef, dependencies: [active] });

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:py-24">
      <Reveal>
        <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--sage)]">
          <span className="h-px w-8 bg-[var(--sage)]/40" />
          The menu
          <span className="h-px w-8 bg-[var(--sage)]/40" />
        </p>
        <h2 className="mt-4 text-center font-serif text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
          Farm to fork, <em className="text-[var(--brand)]">soul to plate</em>
        </h2>
        <p className="mt-3 text-center text-[var(--ink)]/60">
          Everything on our menu is made fresh, from scratch, every single day.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="sticky top-16 z-30 mt-8">
        <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 py-2 sm:justify-center">
          {business.menu.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                i === active
                  ? "bg-[var(--ink)] text-[var(--cream)] shadow-md"
                  : "bg-white/70 text-[var(--ink)]/60 shadow-sm hover:text-[var(--ink)]"
              }`}
            >
              <Icon name={cat.icon} className="h-4 w-4" />
              {cat.name}
            </button>
          ))}
        </div>
      </Reveal>

      <div ref={gridRef} className="mt-6 grid gap-3.5 sm:grid-cols-2">
        {category.items.map((item) => (
          <div
            key={item.name}
            className="menu-card group flex items-start justify-between gap-4 rounded-2xl border border-[var(--ink)]/6 bg-white/80 p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <VegMark veg={item.veg} />
                <h3 className="font-semibold text-[var(--ink)]">{item.name}</h3>
                <Tag tag={item.tag} />
              </div>
              {item.desc && <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/55">{item.desc}</p>}
              <p className="mt-2 font-serif text-lg font-semibold text-[var(--ink)]">₹{item.price}</p>
            </div>
            <button
              aria-label={`Add ${item.name} to order`}
              className="mt-1 flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--brand)]/10 px-4 py-2 text-sm font-semibold text-[var(--brand)] transition-all hover:bg-[var(--brand)] hover:text-white active:scale-95"
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
