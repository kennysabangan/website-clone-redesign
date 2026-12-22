"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE } from "@/components/Motion";
import { addDays, formatDate, formatTime, isClosed, partyLabel, sameDay, seatings } from "@/lib/bistro";
import { BOOKING_WINDOW_DAYS, ReserveButton, useReservation } from "./reservation";

export default function ReservationBar() {
  const { party, date, time, setParty, setDate, setTime } = useReservation();
  const option = (active: boolean) =>
    `h-11 cursor-pointer rounded text-sm font-medium whitespace-nowrap transition-colors ${
      active ? "bg-ink text-white" : "hover:bg-[#f1f1f1]"
    }`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      className="grid grid-cols-2 gap-2 rounded-lg bg-white p-3 shadow-[0_12px_40px_rgb(17_17_17/0.16)] md:grid-cols-[1fr_1.15fr_1fr_auto]"
    >
      <Field label="Party size" value={partyLabel(party)}>
        {(close) => (
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-label={partyLabel(n)}
                aria-pressed={n === party}
                className={option(n === party)}
                onClick={() => {
                  setParty(n);
                  close();
                }}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </Field>

      <Field label="Date" value={date ? formatDate(date) : "Choose a date"} className="max-md:order-first max-md:col-span-2">
        {(close) => (
          <Calendar
            onPick={(d) => {
              setDate(d);
              close();
            }}
          />
        )}
      </Field>

      <Field label="Time" value={formatTime(time)} alignEnd>
        {(close) => (
          <div className="grid grid-cols-2 gap-1">
            {seatings.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === time}
                className={option(t === time)}
                onClick={() => {
                  setTime(t);
                  close();
                }}
              >
                {formatTime(t)}
              </button>
            ))}
          </div>
        )}
      </Field>

      <ReserveButton className="col-span-2 h-14 rounded-xs bg-brand px-8 font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-dark md:col-span-1 md:h-16">
        Reserve a Table
      </ReserveButton>
    </motion.div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  children: (close: () => void) => ReactNode;
  className?: string;
  alignEnd?: boolean;
};

function Field({ label, value, children, className = "", alignEnd }: FieldProps) {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div
      ref={root}
      className={`relative min-w-0 ${className}`}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => {
          const rect = button.current!.getBoundingClientRect();
          setAbove(window.innerHeight - rect.bottom < 400 && rect.top > 400);
          setOpen(!open);
        }}
        className={`flex h-14 w-full cursor-pointer items-center justify-between gap-2 rounded border px-3 text-left transition-colors md:h-16 md:px-4 ${
          open ? "border-ink" : "border-line hover:border-[#9a9a9a]"
        }`}
      >
        <span className="min-w-0">
          <span className="block text-xs text-muted">{label}</span>
          <span className="block truncate text-[15px] font-semibold md:text-base">{value}</span>
        </span>
        <svg viewBox="0 0 12 8" className={`w-3 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={label}
            initial={{ opacity: 0, y: above ? 8 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`absolute z-30 w-[19.5rem] max-w-[calc(100vw-3.5rem)] rounded-lg border border-line bg-white p-3 shadow-[0_16px_48px_rgb(17_17_17/0.18)] ${
              above ? "bottom-full mb-2" : "top-full mt-2"
            } ${alignEnd ? "right-0" : "left-0"}`}
          >
            <Panel close={close} render={children} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Panel({ close, render }: { close: () => void; render: (close: () => void) => ReactNode }) {
  return render(close);
}

function Calendar({ onPick }: { onPick: (d: Date) => void }) {
  const { today, date } = useReservation();
  const [offset, setOffset] = useState(() =>
    today && date ? (date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth() : 0,
  );
  if (!today) return null;

  const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const last = addDays(today, BOOKING_WINDOW_DAYS);
  const lastOffset = (last.getFullYear() - today.getFullYear()) * 12 + last.getMonth() - today.getMonth();
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const arrow = "grid size-11 cursor-pointer place-items-center rounded text-lg hover:bg-[#f1f1f1] disabled:cursor-default disabled:text-[#c4c4c4] disabled:hover:bg-transparent";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" className={arrow} disabled={offset === 0} onClick={() => setOffset(offset - 1)} aria-label="Previous month">
          &larr;
        </button>
        <p className="text-sm font-semibold" aria-live="polite">
          {first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <button type="button" className={arrow} disabled={offset >= lastOffset} onClick={() => setOffset(offset + 1)} aria-label="Next month">
          &rarr;
        </button>
      </div>
      <div className="mt-1 grid grid-cols-7 text-center text-sm">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d} className="py-1 text-xs text-muted" aria-hidden="true">
            {d}
          </span>
        ))}
        {Array.from({ length }, (_, i) => {
          const d = addDays(first, i);
          const selected = date !== null && sameDay(d, date);
          return (
            <button
              key={i}
              type="button"
              disabled={d <= today || d > last || isClosed(d)}
              aria-label={formatDate(d, "long")}
              aria-pressed={selected}
              onClick={() => onPick(d)}
              style={i === 0 ? { gridColumnStart: first.getDay() + 1 } : undefined}
              className={`h-10 cursor-pointer rounded font-medium transition-colors disabled:cursor-default disabled:font-normal disabled:text-[#b5b5b5] ${
                selected ? "bg-brand text-white" : "enabled:hover:bg-[#f1f1f1]"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="mt-2 border-t border-line pt-2 text-xs text-muted">Closed Mondays</p>
    </div>
  );
}
