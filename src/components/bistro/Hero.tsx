"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { QUICK } from "@/components/Motion";
import ReservationBar from "./ReservationBar";
import { ReserveButton, useReservation } from "./reservation";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [past, setPast] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    if (ref.current) setPast(y > ref.current.offsetTop + ref.current.offsetHeight - 120);
  });
  const { isOpen } = useReservation();

  return (
    <section ref={ref} id="top" aria-label="Welcome" className="scroll-mt-32">
      <div className="relative flex h-[calc(100svh-15.25rem-var(--demo-bar))] max-h-[54rem] min-h-[25rem] items-end justify-center overflow-hidden md:h-[calc(100svh-8.5rem-var(--demo-bar))] md:min-h-[27rem]">
        {/* <picture> stops React adding a preload link, which goes unused when the case study frames reuse a cached copy. */}
        <picture>
          <Image
            src="/photos/dining-room.jpg"
            alt="The dining room at Ferraro's, with wooden tables set for dinner under black pendant lamps"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 767px) 120vw, 100vw"
            className="object-cover object-[42%_50%]"
          />
        </picture>
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/80 via-black/45 to-transparent" />
        <h1 className="relative px-4 pb-20 text-center text-[clamp(2.15rem,min(5.4vw,9svh),4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-white md:pb-[5.5rem]">
          {["Handmade pasta,", "wood-fired plates,", "natural wine."].map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
      </div>
      <div className="relative z-20 mx-auto -mt-12 max-w-[66rem] px-4 sm:px-6">
        <ReservationBar />
      </div>

      <AnimatePresence>
        {past && !isOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={QUICK}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <ReserveButton className="h-13 w-full rounded-xs bg-brand font-semibold text-white">Reserve a Table</ReserveButton>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
