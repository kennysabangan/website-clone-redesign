"use client";

import Image from "next/image";
import { useState } from "react";

type Mode = "desktop" | "mobile";

const SHOTS: Record<Mode, { before: string; after: string; w: number; h: number }> = {
  desktop: { before: "/images/compare/before-desktop.jpg", after: "/images/compare/after-desktop.jpg", w: 1440, h: 900 },
  mobile: { before: "/images/compare/before-mobile.jpg", after: "/images/compare/after-mobile.jpg", w: 780, h: 1688 },
};

export default function CompareSlider() {
  const [mode, setMode] = useState<Mode>("desktop");
  const [pos, setPos] = useState(50);
  const shot = SHOTS[mode];

  return (
    <div>
      <div className="flex justify-center">
        <div className="inline-flex rounded-full bg-slate-100 p-1" role="group" aria-label="Screen size">
          {(["desktop", "mobile"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-10 rounded-full px-5 text-sm font-semibold capitalize transition ${
                mode === m ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className={`mx-auto mt-6 ${mode === "mobile" ? "max-w-[340px]" : "max-w-5xl"}`}>
        <div
          className={`overflow-hidden bg-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/10 ${
            mode === "mobile" ? "rounded-[2.25rem] border-[10px] border-slate-900" : "rounded-2xl"
          }`}
        >
          {mode === "desktop" && (
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-xs text-slate-500 ring-1 ring-slate-200">
                ferraros-trattoria.example
              </span>
            </div>
          )}
          <div className="relative select-none" style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
            <Image
              src={shot.after}
              alt="After: the redesigned Ferraro's Trattoria website"
              fill
              sizes={mode === "mobile" ? "320px" : "(min-width: 1024px) 1024px, 100vw"}
              className="object-cover object-top"
              draggable={false}
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image
                src={shot.before}
                alt="Before: the original 2010-style Ferraro's website"
                fill
                sizes={mode === "mobile" ? "320px" : "(min-width: 1024px) 1024px, 100vw"}
                className="object-cover object-top"
                draggable={false}
              />
            </div>

            <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white">
              Before
            </span>
            <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
              After
            </span>

            <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.15)]" style={{ left: `${pos}%` }}>
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-slate-900/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Drag to compare the before and after designs"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted">Drag the handle (or use arrow keys) to compare.</p>
      </div>
    </div>
  );
}
