"use client";

import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { QUICK } from "@/components/Motion";
import { StatusBar } from "./Comparison";

const STEPS = [
  { target: "top", title: "They land on the page", text: "One photo, one line about the food, and the booking bar already on screen." },
  { target: "reserve", title: "They book a table", text: "Party size, day and open times in one place. It works at midnight, when nobody is answering the phone." },
  { target: "menu", title: "They read the menu", text: "Dishes and prices in text they can read at arm's length. No download, no zooming." },
  { target: "events", title: "They plan a party", text: "The back room gets its own section, with prices up front and a short form to ask for a date." },
  { target: "visit", title: "They find the door", text: "Address, hours and a phone number that calls with one tap." },
];

const SCALE = 0.8;
const STEP_SECONDS = 5;

export default function Walkthrough() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const near = useInView(root, { once: true, margin: "600px 0px" });
  const inView = useInView(root, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = loaded && inView && !paused && !reduced;

  useEffect(() => {
    if (!loaded) return;
    frame.current?.contentWindow?.postMessage({ walkthrough: STEPS[active].target, instant: reduced }, window.location.origin);
  }, [active, loaded, reduced]);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((active + 1) % STEPS.length), STEP_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [playing, active]);

  return (
    <div ref={root} className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-24">
      <div className="min-w-0">
        <ol className="border-t border-line">
          {STEPS.map((s, i) => (
            <li key={s.target} className="relative border-b border-line">
              <button
                type="button"
                aria-expanded={i === active}
                onClick={() => {
                  setPaused(true);
                  setActive(i);
                }}
                className={`block w-full cursor-pointer py-4 text-left text-xl font-semibold transition-colors sm:text-2xl lg:py-5 ${
                  i === active ? "text-ink" : "text-[#6b7280] hover:text-ink"
                }`}
              >
                {s.title}
              </button>
              <AnimatePresence initial={false}>
                {i === active && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={QUICK}
                    className="overflow-hidden"
                  >
                    <p className="max-w-lg pb-5 text-[17px] leading-relaxed text-muted lg:pb-6">{s.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {i === active && (
                <motion.span
                  key={String(playing)}
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand"
                  initial={{ scaleX: playing ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: playing ? STEP_SECONDS : 0, ease: "linear" }}
                />
              )}
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="mt-5 inline-flex h-11 cursor-pointer items-center gap-2 rounded border border-line px-4 text-[15px] font-semibold transition-colors hover:border-ink motion-reduce:hidden"
        >
          {paused ? <Play size={16} strokeWidth={1.5} aria-hidden="true" /> : <Pause size={16} strokeWidth={1.5} aria-hidden="true" />}
          {paused ? "Play the tour" : "Pause the tour"}
        </button>
      </div>

      <div className="mx-auto max-[359px]:[zoom:0.8] rounded-[44px] bg-ink p-[9px] shadow-[0_18px_50px_rgb(17_24_39/0.16)] lg:mr-16">
        <div className="overflow-hidden rounded-[35px] bg-white" style={{ width: 390 * SCALE }}>
          <StatusBar height={44 * SCALE} scale={SCALE} />
          <div className="relative overflow-hidden bg-paper" style={{ height: 760 * SCALE }} inert>
            {near && (
              <iframe
                ref={frame}
                src="/redesign"
                title="The new site on a phone"
                tabIndex={-1}
                onLoad={() => setLoaded(true)}
                className="absolute top-0 left-0 origin-top-left border-0"
                style={{ width: 390, height: 760, transform: `scale(${SCALE})` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
