"use client";

import { motion } from "motion/react";
import { speed } from "@/lib/speed";

/** Bars fill at a pace that matches the real difference between the two sites. */
export default function SpeedBars() {
  const rows = [
    { label: "Old site", seconds: speed.oldSeconds, text: `${speed.oldSeconds} seconds`, fill: "bg-[#8a8a8a]" },
    { label: "New site", seconds: speed.newSeconds, text: `Under ${speed.newSeconds} seconds`, fill: "bg-brand" },
  ];
  return (
    <figure>
      <figcaption className="text-lg font-semibold">Time until the main photo appears on a phone with a weak signal</figcaption>
      <div className="mt-6 space-y-5">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between gap-4">
              <span>{r.label}</span>
              <span className="font-semibold whitespace-nowrap">{r.text}</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-xs bg-line">
              <motion.div
                className={`h-full origin-left ${r.fill}`}
                style={{ width: `${(r.seconds / speed.oldSeconds) * 100}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: (r.seconds / speed.oldSeconds) * 2.4, ease: "linear", delay: 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
