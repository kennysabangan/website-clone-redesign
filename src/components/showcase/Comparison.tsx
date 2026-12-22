"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { EASE } from "@/components/Motion";

type Mode = "desktop" | "phone";
type Size = { width: number; height: number; scale: number };
type Layout = Record<Mode, Size> & { initial: Mode };

const PHONE = { width: 390, height: 844, statusBar: 44, bezel: 9 };
const CHROME = 40;
const OLD_PAGE_WIDTH = 980;
const SPRING = { type: "spring", stiffness: 210, damping: 28 } as const;

const clamp = (min: number, n: number, max: number) => Math.min(max, Math.max(min, n));

/** Fits both frames to the column width and, on larger screens, to the space above the fold. */
function measure(column: number): Layout {
  const compact = column < 640;
  const vh = window.innerHeight;
  const desktopScale = column / 1280;
  const desktopHeight = compact ? 900 : clamp(570, (vh - 268) / desktopScale, 760);
  const phoneScale = compact ? Math.min(0.8, (column - 30) / PHONE.width) : clamp(0.74, (vh - 210) / PHONE.height, 0.9);
  return {
    desktop: { width: 1280, height: desktopHeight, scale: desktopScale },
    phone: { width: PHONE.width, height: PHONE.height - PHONE.statusBar, scale: phoneScale },
    initial: compact ? "phone" : "desktop",
  };
}

export default function Comparison({ intro }: { intro: React.ReactNode }) {
  const column = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const inView = useInView(column, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();

  const [layout, setLayout] = useState<Layout | null>(null);
  const [choice, setChoice] = useState<Mode | null>(null);
  const [visited, setVisited] = useState<Mode[]>([]);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const touched = useRef(false);

  const split = useMotionValue(50);
  const left = useMotionTemplate`${split}%`;
  const oldLabel = useTransform(split, [4, 16], [0.25, 1]);
  const newLabel = useTransform(split, [84, 96], [1, 0.25]);

  const mode: Mode = choice ?? layout?.initial ?? "desktop";

  useLayoutEffect(() => {
    const el = column.current!;
    let last = 0;
    const observer = new ResizeObserver(() => {
      // Phones change height while the address bar hides, so only react to width.
      if (el.clientWidth === last) return;
      last = el.clientWidth;
      setLayout(measure(last));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pick = (next: Mode) => {
    // Keep frames that were already loaded, so switching back is instant.
    setVisited((v) => (v.includes(mode) ? v : [...v, mode]));
    setChoice(next);
  };

  // One gentle left-right nudge to show that the handle moves.
  useEffect(() => {
    if (!ready || !inView || reduced || touched.current) return;
    const controls = animate(split, [50, 44, 55, 50], { duration: 1.8, delay: 0.9, ease: "easeInOut" });
    return () => controls.stop();
  }, [ready, inView, reduced, split]);

  const update = (value: number) => split.set(clamp(0, value, 100));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    touched.current = true;
    split.stop();
    const box = viewport.current!.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * 100;
    // A mouse click away from the handle brings the handle to the pointer. Touch only drags,
    // so scrolling past the frame never moves it.
    if (e.pointerType === "mouse" && Math.abs(at - split.get()) * box.width > 2800) {
      animate(split, at, { type: "spring", stiffness: 500, damping: 45 });
      drag.current = { x: e.clientX, from: at };
    } else {
      drag.current = { x: e.clientX, from: split.get() };
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const moved = e.clientX - drag.current.x;
    if (moved === 0) return;
    split.stop();
    update(drag.current.from + (moved / viewport.current!.clientWidth) * 100);
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    const now = split.get();
    const next = {
      ArrowLeft: now - step,
      ArrowDown: now - step,
      ArrowRight: now + step,
      ArrowUp: now + step,
      Home: 0,
      End: 100,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    touched.current = true;
    split.stop();
    update(next);
  };

  const phone = mode === "phone";
  const size = layout?.[mode];
  const inner = size && {
    width: size.width * size.scale,
    height: (phone ? PHONE.height : size.height) * size.scale,
  };
  const chrome = phone ? 0 : CHROME;
  const bezel = phone ? PHONE.bezel : 1;

  const labels = (
    <>
      <motion.span style={{ opacity: oldLabel }} className="rounded-xs border border-[#b9b9b9] bg-white px-2 py-1 text-xs leading-none font-semibold whitespace-nowrap">
        Old site (2009)
      </motion.span>
      <motion.span style={{ opacity: newLabel }} className="rounded-xs border border-brand bg-brand px-2 py-1 text-xs leading-none font-semibold whitespace-nowrap text-white">
        New redesign
      </motion.span>
    </>
  );

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        {intro}
        <Toggle mode={mode} onChange={pick} />
      </div>

      <div ref={column} className="relative mt-5 md:mt-6">
        {!inner && <div className="h-[41rem] rounded-lg bg-[#f4f4f4] sm:h-[calc(clamp(34rem,100svh-14rem,46rem))]" />}
        {inner && layout && (
          <>
            {phone && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mx-auto mb-3 flex justify-between"
                style={{ width: inner.width + bezel * 2 }}
              >
                {labels}
              </motion.div>
            )}
            <motion.div
              initial={false}
              animate={{
                width: inner.width + (phone ? bezel * 2 : 0),
                height: inner.height + chrome + (phone ? bezel * 2 : bezel),
                borderRadius: phone ? 44 : 8,
                padding: bezel,
              }}
              transition={SPRING}
              className={`relative mx-auto max-w-full overflow-hidden shadow-[0_18px_50px_rgb(17_17_17/0.14)] transition-colors duration-300 ${
                phone ? "bg-ink" : "bg-[#c9c9c9]"
              }`}
            >
              <motion.div
                initial={false}
                animate={{ borderRadius: phone ? 35 : 7 }}
                transition={SPRING}
                className="relative flex h-full w-full flex-col overflow-hidden bg-white"
              >
                {!phone && (
                  <div className="flex h-10 shrink-0 items-center gap-3 border-b border-[#d8d8d8] bg-[#ececec] px-3">
                    <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                      <i className="size-2.5 rounded-full bg-[#bdbdbd]" />
                      <i className="size-2.5 rounded-full bg-[#bdbdbd]" />
                      <i className="size-2.5 rounded-full bg-[#bdbdbd]" />
                    </span>
                    <div className="flex flex-1 items-center justify-between gap-3">
                      {labels}
                    </div>
                    <span className="pointer-events-none absolute left-1/2 hidden w-72 -translate-x-1/2 rounded bg-white py-1 text-center text-xs text-muted sm:block" aria-hidden="true">
                      www.ferraros-trattoria.example
                    </span>
                  </div>
                )}

                <div
                  ref={viewport}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  className="relative min-h-0 flex-1 cursor-ew-resize touch-pan-y overflow-hidden select-none"
                >
                  {(["desktop", "phone"] as const).map(
                    (m) =>
                      (m === mode || visited.includes(m)) && (
                        <Pair key={m} mode={m} size={layout[m]} active={m === mode} split={split} onReady={() => setReady(true)} />
                      ),
                  )}

                  <motion.div style={{ left }} className="absolute inset-y-0 z-10 w-0">
                    <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_10px_rgb(0_0_0/0.45)]" />
                    <motion.div
                      role="slider"
                      tabIndex={0}
                      aria-label="Compare the old site with the new redesign"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={50}
                      aria-orientation="horizontal"
                      ref={(el) => {
                        if (!el) return;
                        const sync = (v: number) => {
                          el.setAttribute("aria-valuenow", String(Math.round(v)));
                          el.setAttribute("aria-valuetext", `${Math.round(v)}% old site, ${100 - Math.round(v)}% new redesign`);
                        };
                        sync(split.get());
                        return split.on("change", sync);
                      }}
                      onKeyDown={onKeyDown}
                      animate={{ scale: dragging ? 1.08 : 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                      className={`absolute top-1/2 -mt-6 -ml-6 grid size-12 place-items-center rounded-full bg-white text-ink shadow-[0_2px_14px_rgb(0_0_0/0.35)] ${
                        dragging ? "cursor-grabbing" : "cursor-grab"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {phone && <PhoneNotes frame={inner.width} />}
          </>
        )}
      </div>

      <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row md:mt-6">
        <SiteLink href="/original">Open old site</SiteLink>
        <SiteLink href="/redesign">View new site</SiteLink>
      </div>
    </div>
  );
}

function SiteLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="inline-flex h-12 items-center justify-center rounded border border-ink px-7 font-semibold transition-colors hover:bg-ink hover:text-white"
    >
      {children}
    </Link>
  );
}

function Toggle({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div role="group" aria-label="Screen size" className="grid shrink-0 grid-cols-2 rounded-md bg-[#ededed] p-1 max-md:w-full">
      {(["desktop", "phone"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => onChange(m)}
          className="relative h-11 cursor-pointer rounded px-6 text-[15px] font-semibold"
        >
          {mode === m && <motion.span layoutId="screen-size" className="absolute inset-0 rounded bg-ink" transition={SPRING} />}
          <span className={`relative transition-colors ${mode === m ? "text-white" : "text-ink"}`}>{m === "desktop" ? "Desktop" : "Phone"}</span>
        </button>
      ))}
    </div>
  );
}

/** The two live pages, stacked. The new one is clipped to the right of the handle. */
function Pair({
  mode,
  size,
  active,
  split,
  onReady,
}: {
  mode: Mode;
  size: Size;
  active: boolean;
  split: MotionValue<number>;
  onReady: () => void;
}) {
  const clipPath = useMotionTemplate`inset(0 0 0 ${split}%)`;
  const loaded = useRef(0);
  const onLoad = () => {
    loaded.current += 1;
    if (loaded.current === 2) onReady();
  };
  const phone = mode === "phone";
  const bar = phone ? PHONE.statusBar * size.scale : 0;
  const width = size.width * size.scale;
  const height = size.height * size.scale;
  // The old page has a fixed width, so a phone shows it zoomed out.
  const old = phone ? size.width / OLD_PAGE_WIDTH : 1;

  return (
    <motion.div
      inert
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.35 }}
      className="pointer-events-none absolute top-0 left-1/2"
      style={{ width, height: height + bar, x: "-50%" }}
    >
      {phone && <StatusBar height={bar} scale={size.scale} />}
      <div className="relative overflow-hidden bg-[#f4f4f4]" style={{ height }}>
        <Page src="/original" title="Old site from 2009" width={size.width / old} height={size.height / old} scale={size.scale * old} onLoad={onLoad} />
        <motion.div className="absolute inset-0 bg-white" style={{ clipPath }}>
          <Page src="/redesign" title="New redesign" width={size.width} height={size.height} scale={size.scale} onLoad={onLoad} />
        </motion.div>
      </div>
    </motion.div>
  );
}

function Page({ src, title, width, height, scale, onLoad }: { src: string; title: string; width: number; height: number; scale: number; onLoad: () => void }) {
  return (
    <iframe
      src={src}
      title={title}
      tabIndex={-1}
      onLoad={onLoad}
      className="absolute top-0 left-0 origin-top-left border-0 bg-white"
      style={{ width: Math.ceil(width), height: Math.ceil(height), transform: `scale(${scale})` }}
    />
  );
}

export function StatusBar({ height, scale }: { height: number; scale: number }) {
  return (
    <div className="relative flex items-center bg-white font-semibold" style={{ height, fontSize: 15 * scale, paddingInline: 30 * scale }} aria-hidden="true">
      9:41
      <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-ink" style={{ width: 104 * scale, height: 28 * scale }} />
    </div>
  );
}

function PhoneNotes({ frame }: { frame: number }) {
  const notes = [
    ["The old site", "The whole desktop page, shrunk until the text is too small to read. Booking means calling and hoping someone picks up."],
    ["The new redesign", "Built for a phone from the start. The date, time and Reserve button are on the first screen."],
  ];
  return notes.map(([title, text], i) => (
    <motion.div
      key={title}
      initial={{ opacity: 0, x: i ? -16 : 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
      className={`absolute top-[34%] hidden w-64 lg:block ${i ? "" : "text-right"}`}
      style={i ? { left: `calc(50% + ${frame / 2 + 64}px)` } : { right: `calc(50% + ${frame / 2 + 64}px)` }}
    >
      <p className={`text-xl font-semibold ${i ? "text-brand" : ""}`}>{title}</p>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
    </motion.div>
  ));
}
