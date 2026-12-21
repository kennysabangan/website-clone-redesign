"use client";

import { useEffect, useRef, useState } from "react";

const SIZES = {
  // The original has no responsive viewport, so a real phone lays it
  // out 980px wide and zooms out. The preview does the same.
  mobile: { before: 980, after: 390, ratio: 780 / 1240 },
  desktop: { before: 1280, after: 1280, ratio: 16 / 9 },
};

/** Jumping to an #anchor in a frame also scrolls the page around it. Scroll only the frame instead. */
function containAnchors(frame: HTMLIFrameElement) {
  const win = frame.contentWindow;
  const doc = frame.contentDocument;
  if (!win || !doc) return;
  doc.addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    const target = doc.getElementById(link.getAttribute("href")!.slice(1));
    const top = target ? target.getBoundingClientRect().top + win.scrollY - parseFloat(win.getComputedStyle(target).scrollMarginTop) : 0;
    win.scrollTo({ top });
  });
}

/** The real page, running in an iframe at its true viewport width and scaled to fit the column. */
export default function LiveFrame({ site, device }: { site: "before" | "after"; device: "desktop" | "mobile" }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { ratio, [site]: viewport } = SIZES[device];
  const scale = width / viewport;

  return (
    <div
      className={`relative mx-auto w-full overflow-hidden rounded-lg border border-stone-300 bg-paper ${device === "mobile" ? "max-w-[22.5rem]" : ""}`}
    >
      <div ref={box} style={{ aspectRatio: ratio }}>
        {!loaded && <p className="absolute inset-0 flex items-center justify-center text-muted">Loading the live page</p>}
        {width > 0 && (
          <iframe
            src={`/${site}`}
            title={`${site === "before" ? "Original" : "Redesigned"} Ferraro's website, live ${device} preview`}
            onLoad={(e) => {
              containAnchors(e.currentTarget);
              setLoaded(true);
            }}
            className={`absolute top-0 left-0 origin-top-left border-0 bg-white transition-opacity ${loaded ? "" : "opacity-0"}`}
            style={{ width: viewport, height: width / ratio / scale, transform: `scale(${scale})` }}
          />
        )}
      </div>
    </div>
  );
}
