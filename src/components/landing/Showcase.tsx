"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import LiveFrame from "./LiveFrame";
import Segmented from "./Segmented";
import SplitSlider from "./SplitSlider";

type Mode = "after" | "before" | "split";
type Device = "desktop" | "mobile";

export type Note = { title: string; before: string; after: string };

const MODES = [
  { id: "after" as const, label: <>Redesigned<span className="hidden sm:inline"> site</span></> },
  { id: "before" as const, label: <>Original<span className="hidden sm:inline"> legacy site</span></> },
  { id: "split" as const, label: <>Split<span className="hidden sm:inline"> comparison</span></> },
];

const HINT: Record<Mode, string> = {
  split: "Drag the handle, or focus it and use the arrow keys.",
  after: "This is the live site. Scroll it, open the quote form, book a table.",
  before: "This is the live original. Scroll it and try to find the menu.",
};

function subscribe(cb: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function Showcase({ notes }: { notes: Note[] }) {
  const isSmall = useSyncExternalStore(subscribe, () => window.matchMedia("(max-width: 767px)").matches, () => false);
  const [mode, setMode] = useState<Mode>("split");
  const [picked, setPicked] = useState<Device | null>(null);
  const device: Device = picked ?? (isSmall ? "mobile" : "desktop");
  const sideBySide = mode === "split" && picked === "mobile" && !isSmall;

  return (
    <div>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <Segmented label="Which site to show" value={mode} onChange={setMode} options={MODES} />
        <Segmented
          label="Screen size"
          value={device}
          onChange={setPicked}
          options={[
            { id: "desktop", label: "Desktop" },
            { id: "mobile", label: "Phone" },
          ]}
          className="hidden md:flex"
        />
      </div>

      <div className="mt-3 md:mt-4">
        {sideBySide ? (
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8">
            {(["before", "after"] as const).map((site) => (
              <div key={site} className="min-w-0">
                <p className={`mb-2 text-center text-[15px] font-semibold ${site === "before" ? "text-legacy" : "text-brand"}`}>
                  {site === "before" ? "Original" : "Redesigned"}
                </p>
                <LiveFrame site={site} device="mobile" />
              </div>
            ))}
          </div>
        ) : mode === "split" ? (
          <SplitSlider device={picked ?? "auto"} />
        ) : (
          <LiveFrame key={`${mode}-${device}`} site={mode} device={device} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 text-[15px] text-muted">
        <p aria-live="polite">{sideBySide ? "Both live, at the same phone size. Scroll each one." : HINT[mode]}</p>
        <p className="flex gap-5">
          {(["before", "after"] as const).map((s) => (
            <Link
              key={s}
              href={`/${s}`}
              prefetch={false}
              className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4 hover:text-brand"
            >
              Open {s === "before" ? "original" : "redesign"}
            </Link>
          ))}
        </p>
      </div>

      <dl className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {notes.map((n) => (
          <div key={n.title} className="min-w-0 border-t border-ink pt-4">
            <dt className="font-semibold">{n.title}</dt>
            {mode !== "after" && (
              <dd className="mt-2 leading-relaxed text-muted">
                <span className="font-semibold text-legacy">Original: </span>
                {n.before}
              </dd>
            )}
            {mode !== "before" && (
              <dd className="mt-2 leading-relaxed text-muted">
                <span className="font-semibold text-brand">Redesigned: </span>
                {n.after}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
