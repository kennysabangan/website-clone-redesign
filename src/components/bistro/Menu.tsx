"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { EASE } from "@/components/Motion";
import { menu } from "@/lib/bistro";

export default function Menu() {
  const [active, setActive] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = menu[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + menu.length) % menu.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu sections"
        onKeyDown={onKeyDown}
        className="flex justify-between border-b border-[#d9d6d0] sm:justify-start sm:gap-10"
      >
        {menu.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={i === active}
            aria-controls="menu-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative h-12 cursor-pointer text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors min-[390px]:text-xs sm:text-[13px] sm:tracking-[0.12em] ${
              i === active ? "text-brand" : "text-muted hover:text-ink"
            }`}
          >
            {c.name}
            {i === active && (
              <motion.span
                layoutId="menu-underline"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-brand"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
          </button>
        ))}
      </div>

      <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category.id}`} className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:min-h-[34rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={category.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Image src={category.img} alt={category.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="min-w-0 self-center"
        >
          <p className="font-display text-2xl leading-snug font-medium text-pretty">{category.note}</p>
          <ul className="mt-5">
            {category.items.map(([name, description, price]) => (
              <li key={name} className="border-t border-[#dedbd5] py-4 last:border-b">
                <p className="flex items-baseline gap-3 font-display text-[1.45rem] leading-tight font-semibold sm:text-[1.6rem]">
                  <span className="min-w-0">{name}</span>
                  <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-[#a8a49c]" />
                  <span className="font-sans text-base font-medium tabular-nums">${price}</span>
                </p>
                <p className="mt-1 pr-12 text-[15px] leading-relaxed text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
