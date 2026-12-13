"use client";

import { useEffect, useState } from "react";
import { formatHour, hours } from "@/lib/ferraros";

/** Live "open now" indicator computed from the visitor's local time. */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const today = hours[now.getDay()];
      const h = now.getHours() + now.getMinutes() / 60;
      if (h >= today.open && h < today.close) {
        setLabel({ open: true, text: `Open now · until ${formatHour(today.close)}` });
      } else if (h < today.open) {
        setLabel({ open: false, text: `Opens today at ${formatHour(today.open)}` });
      } else {
        const tomorrow = hours[(now.getDay() + 1) % 7];
        setLabel({ open: false, text: `Closed · opens ${tomorrow.short} ${formatHour(tomorrow.open)}` });
      }
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-live="polite">
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${label?.open ? "bg-emerald-500" : "bg-amber-500"}`}
        aria-hidden="true"
      />
      <span>{label ? label.text : "Open daily from 11am"}</span>
    </span>
  );
}
