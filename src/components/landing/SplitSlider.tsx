"use client";

import { getImageProps } from "next/image";
import { useState } from "react";

/** "auto" follows the visitor's screen (phone shots on phones) using CSS only, so there is no layout shift. */
export type SplitDevice = "auto" | "desktop" | "mobile";

const SHOTS = {
  desktop: { w: 2160, h: 1215, sizes: "(min-width: 1280px) 1200px, 100vw" },
  mobile: { w: 780, h: 1240, sizes: "360px" },
};

function Shot({ kind, device, alt }: { kind: "before" | "after"; device: SplitDevice; alt: string }) {
  const props = (d: "desktop" | "mobile") =>
    getImageProps({
      src: `/images/compare/${kind}-${d}.jpg`,
      alt,
      width: SHOTS[d].w,
      height: SHOTS[d].h,
      sizes: SHOTS[d].sizes,
      loading: "eager",
      fetchPriority: "high",
    }).props;
  const img = props(device === "mobile" ? "mobile" : "desktop");
  const phone = device === "auto" ? props("mobile") : null;
  return (
    <picture>
      {phone && <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes={phone.sizes} />}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...img} draggable={false} className="absolute inset-0 h-full w-full object-cover object-top" />
    </picture>
  );
}

const WIDTH: Record<SplitDevice, string> = {
  auto: "max-w-[22.5rem] md:max-w-none",
  desktop: "",
  mobile: "max-w-[22.5rem]",
};
const FRAME: Record<SplitDevice, string> = {
  auto: "aspect-[780/1240] md:aspect-[16/9]",
  desktop: "aspect-[16/9]",
  mobile: "aspect-[780/1240]",
};

export default function SplitSlider({ device }: { device: SplitDevice }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={`mx-auto w-full ${WIDTH[device]}`}>
      <p className="mb-2 flex justify-between text-[15px] font-semibold" aria-hidden="true">
        <span className="text-legacy">Original</span>
        <span className="text-brand">Redesigned</span>
      </p>
      <div className={`relative overflow-hidden rounded-lg border border-stone-300 bg-white select-none ${FRAME[device]}`}>
        <Shot kind="after" device={device} alt="Redesigned Ferraro's website: large pasta photo, clear headline and a reserve button" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Shot kind="before" device={device} alt="Original Ferraro's website: crowded 2010 layout with tiny text and nine menu tabs" />
        </div>
  
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare the original and redesigned sites"
          aria-valuetext={`${Math.round(pos)}% original, ${Math.round(100 - pos)}% redesigned`}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(28_25_23/0.2)] peer-focus-visible:[&>div]:outline-2 peer-focus-visible:[&>div]:outline-offset-2"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgb(28_25_23/0.3)] outline-ink">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
