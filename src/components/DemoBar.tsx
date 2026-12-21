"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

type Props = { current: "before" | "after" };

/**
 * Slim bar on top of the demo sites so visitors can always get back to the case study.
 * Hidden when the page runs inside the live preview on the portfolio page.
 */
export default function DemoBar({ current }: Props) {
  const embedded = useSyncExternalStore(
    () => () => {},
    () => window.self !== window.top,
    () => false,
  );
  if (embedded) return null;

  const other = current === "before" ? "after" : "before";
  return (
    <div className="demo-bar relative z-50 border-b border-stone-200 bg-stone-100 font-sans text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 px-4 text-[13px] leading-5 sm:px-6">
        <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
          &larr; Case study
        </Link>
        <p className="text-muted">
          <strong className="font-semibold text-ink">{current === "before" ? "Original" : "Redesigned"}</strong>
          <span className="hidden sm:inline"> site, fictional business with sample data</span>
        </p>
        <Link
          href={`/${other}`}
          prefetch={false}
          className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
        >
          See {other === "before" ? "original" : "redesign"} &rarr;
        </Link>
      </div>
    </div>
  );
}
