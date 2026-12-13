"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import type { ShotInfo } from "@/lib/clone-match";

type Device = "desktop" | "mobile";
type View = "side" | "swipe" | "diff";

const VIEWS: { id: View; label: string }[] = [
  { id: "side", label: "Side by side" },
  { id: "swipe", label: "Swipe" },
  { id: "diff", label: "Pixel diff" },
];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex max-w-full rounded-full bg-slate-100 p-1" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-10 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition sm:px-5 ${
            value === o.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Shot({ src, alt, info, priority = false }: { src: string; alt: string; info: ShotInfo; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={info.width}
      height={info.refHeight}
      sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
      loading={priority ? "eager" : "lazy"}
      className="block h-auto w-full select-none"
      draggable={false}
    />
  );
}

export default function CompareViewer({ shots }: { shots: Record<Device, ShotInfo> }) {
  // Phones default to the 375px screenshots; anyone can switch with the toggle.
  const isSmall = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(max-width: 767px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
  const [picked, setDevice] = useState<Device | null>(null);
  const device: Device = picked ?? (isSmall ? "mobile" : "desktop");
  const [view, setView] = useState<View>("side");
  const [pos, setPos] = useState(50);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const syncing = useRef(false);

  const info = shots[device];
  const src = (kind: "reference" | "clone" | "diff") => `/images/clone-compare/${kind}-${device}.jpg`;
  const frame = device === "mobile" ? "mx-auto w-full max-w-[375px]" : "w-full";
  const pane = "h-[65vh] min-h-[420px] overflow-y-auto overscroll-contain rounded-2xl bg-white ring-1 ring-slate-200";

  function sync(from: HTMLDivElement | null, to: HTMLDivElement | null) {
    if (!from || !to || syncing.current) return;
    syncing.current = true;
    const ratio = from.scrollTop / Math.max(1, from.scrollHeight - from.clientHeight);
    to.scrollTop = ratio * (to.scrollHeight - to.clientHeight);
    requestAnimationFrame(() => (syncing.current = false));
  }

  return (
    <div>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Segmented
          label="Screen size"
          value={device}
          onChange={setDevice}
          options={[
            { id: "desktop", label: "Desktop 1440" },
            { id: "mobile", label: "Mobile 375" },
          ]}
        />
        <Segmented label="Comparison view" value={view} onChange={setView} options={VIEWS} />
      </div>

      <div className="mt-8">
        {view === "side" && (
          <div className="grid gap-6 md:grid-cols-2">
            {(
              [
                ["Reference design", "reference", left, right],
                ["Next.js clone", "clone", right, left],
              ] as const
            ).map(([title, kind, me, other]) => (
              <div key={kind} className="min-w-0">
                <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold">{title}</span>
                  <span className="text-muted">{kind === "reference" ? "Static design comp" : "Live /clone route"}</span>
                </div>
                <div ref={me} onScroll={() => sync(me.current, other.current)} className={pane}>
                  <div className={frame}>
                    <Shot
                      src={src(kind)}
                      alt={`${title}, ${device} full page`}
                      info={info}
                      priority
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === "swipe" && (
          <div>
            <div className={pane}>
              <div className={`relative ${frame}`}>
                <Shot src={src("clone")} alt={`Next.js clone, ${device} full page`} info={info} priority />
                <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                  <Shot src={src("reference")} alt={`Reference design, ${device} full page`} info={info} priority />
                </div>
                <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand" style={{ left: `${pos}%` }} />
              </div>
            </div>
            <div className="mx-auto mt-4 flex max-w-md items-center gap-3 text-sm font-semibold">
              <span>Reference</span>
              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Swipe between reference and clone"
                className="h-11 min-w-0 flex-1 accent-brand"
              />
              <span>Clone</span>
            </div>
          </div>
        )}

        {view === "diff" && (
          <div>
            <div className={pane}>
              <div className={frame}>
                <Shot src={src("diff")} alt={`Pixel difference map, ${device}`} info={info} priority />
              </div>
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted">
              Gray shows matching pixels; <span className="font-semibold text-red-600">red</span> marks pixels that
              differ. The few differences come from Next.js serving re-compressed WebP photos and from icon
              anti-aliasing. Layout, type and spacing line up exactly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
