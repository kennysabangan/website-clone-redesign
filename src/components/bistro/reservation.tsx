"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import Modal, { CloseButton } from "@/components/Modal";
import { EASE } from "@/components/Motion";
import {
  addDays,
  DEFAULT_TIME,
  formatDate,
  formatTime,
  isClosed,
  nextOpenDay,
  partyLabel,
  restaurant,
  slotsNear,
} from "@/lib/bistro";

export const BOOKING_WINDOW_DAYS = 45;

type Reservation = {
  /** Null while server-rendering, so the static page never bakes in a date. */
  today: Date | null;
  party: number;
  date: Date | null;
  time: number;
  setParty: (n: number) => void;
  setDate: (d: Date) => void;
  setTime: (t: number) => void;
  openReserve: () => void;
  isOpen: boolean;
};

const Context = createContext<Reservation | null>(null);

export function useReservation() {
  const value = useContext(Context);
  if (!value) throw new Error("useReservation needs a ReservationProvider");
  return value;
}

const noSubscription = () => () => {};
const localDay = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

export function ReservationProvider({ children }: { children: ReactNode }) {
  const day = useSyncExternalStore(noSubscription, localDay, () => "");
  const today = useMemo(() => {
    if (!day) return null;
    const [y, m, d] = day.split("-").map(Number);
    return new Date(y, m, d);
  }, [day]);

  const [party, setParty] = useState(2);
  const [picked, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState(DEFAULT_TIME);
  const [isOpen, setOpen] = useState(false);
  const date = picked ?? (today && nextOpenDay(today));
  const openReserve = useCallback(() => setOpen(true), []);

  // The case study's phone walkthrough drives this page through messages.
  useEffect(() => {
    if (window.self === window.top) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || typeof e.data?.walkthrough !== "string") return;
      const target: string = e.data.walkthrough;
      setOpen(target === "reserve");
      if (target === "reserve") return;
      const el = target === "top" ? null : document.getElementById(target);
      const top = el ? el.getBoundingClientRect().top + window.scrollY - 64 : 0;
      window.scrollTo({ top, behavior: e.data.instant ? "instant" : "smooth" });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <Context value={{ today, party, date, time, setParty, setDate, setTime, openReserve, isOpen }}>
      {children}
      <Modal open={isOpen} onClose={() => setOpen(false)} label="Reserve a table">
        <ReserveFlow onClose={() => setOpen(false)} />
      </Modal>
    </Context>
  );
}

export function ReserveButton({ className, children = "Reserve" }: { className?: string; children?: ReactNode }) {
  const { openReserve } = useReservation();
  return (
    <button type="button" onClick={openReserve} className={`cursor-pointer ${className ?? ""}`}>
      {children}
    </button>
  );
}

const inputClass =
  "mt-1.5 block h-12 w-full min-w-0 rounded border border-line bg-white px-3 text-base text-ink placeholder:text-[#767676] focus-visible:border-ink focus-visible:outline-offset-0";

export function TextField({ label, ...rest }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="block min-w-0 text-sm font-medium">
      {label}
      <input {...rest} className={inputClass} />
    </label>
  );
}

function ReserveFlow({ onClose }: { onClose: () => void }) {
  const { today, party, date, time, setParty, setDate } = useReservation();
  const [slot, setSlot] = useState<number | null>(null);
  const [guest, setGuest] = useState<{ name: string; email: string } | null>(null);

  if (!today || !date) return null;

  if (guest && slot !== null) {
    return <Confirmation guest={guest} party={party} date={date} time={slot} onClose={onClose} />;
  }

  const days = Array.from({ length: BOOKING_WINDOW_DAYS }, (_, i) => addDays(today, i + 1)).filter((d) => !isClosed(d));
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setGuest({ name: String(data.get("name")).trim(), email: String(data.get("email")).trim() });
  };

  return (
    <div>
      <div className="flex items-center justify-between border-b border-line py-2 pr-2 pl-5 sm:pl-6">
        <h2 className="font-display text-2xl font-semibold">Reserve a table</h2>
        <CloseButton onClick={onClose} />
      </div>
      <div className="px-5 pt-5 pb-6 sm:px-6">
        <div className="grid grid-cols-2 gap-3">
          <label className="block min-w-0 text-sm font-medium">
            Party size
            <select value={party} onChange={(e) => setParty(Number(e.target.value))} className={inputClass}>
              {Array.from({ length: 8 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {partyLabel(i + 1)}
                </option>
              ))}
            </select>
          </label>
          <label className="block min-w-0 text-sm font-medium">
            Date
            <select
              value={date.getTime()}
              onChange={(e) => {
                setDate(new Date(Number(e.target.value)));
                setSlot(null);
              }}
              className={inputClass}
            >
              {days.map((d) => (
                <option key={d.getTime()} value={d.getTime()}>
                  {formatDate(d)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Available times near {formatTime(time)}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 min-[400px]:grid-cols-4">
            {slotsNear(date, time).map((s) => (
              <button
                key={s.time}
                type="button"
                disabled={s.soldOut}
                aria-pressed={slot === s.time}
                aria-label={s.soldOut ? `${formatTime(s.time)}, sold out` : undefined}
                onClick={() => setSlot(s.time)}
                className={`relative h-11 cursor-pointer rounded border text-sm font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:border-line disabled:text-[#767676] disabled:line-through ${
                  slot === s.time ? "border-brand text-white" : "border-[#c9c9c9] hover:border-ink"
                }`}
              >
                {slot === s.time && (
                  <motion.span
                    layoutId="slot"
                    className="absolute -inset-px rounded bg-brand"
                    transition={{ type: "spring", stiffness: 500, damping: 34 }}
                  />
                )}
                <span className="relative">{formatTime(s.time)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <AnimatePresence initial={false}>
          {slot !== null && (
            <motion.form
              onSubmit={submit}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="-mx-1 overflow-hidden px-1"
            >
              <p className="mt-6 border-t border-line pt-5 font-display text-xl leading-snug font-semibold text-balance lining-nums">
                {partyLabel(party)}, {formatDate(date, "long")} at {formatTime(slot)}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 [&>:first-child]:sm:col-span-2">
                <TextField label="Name" name="name" autoComplete="name" required pattern=".*\S.*" />
                <TextField label="Phone" name="phone" type="tel" autoComplete="tel" required minLength={7} />
                <TextField label="Email" name="email" type="email" autoComplete="email" required />
              </div>
              <button
                type="submit"
                className="mt-6 mb-1 h-13 w-full cursor-pointer rounded-xs bg-brand font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Confirm reservation
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="mt-5 text-sm leading-relaxed text-muted">
          Coming tonight, or more than eight of you? Call {restaurant.phone}. This is a demo, so nothing is really
          booked.
        </p>
      </div>
    </div>
  );
}

function Confirmation({
  guest,
  party,
  date,
  time,
  onClose,
}: {
  guest: { name: string; email: string };
  party: number;
  date: Date;
  time: number;
  onClose: () => void;
}) {
  const rows = [
    ["Name", guest.name],
    ["Party", partyLabel(party)],
    ["When", `${formatDate(date, "long")}, ${formatTime(time)}`],
    ["Where", `${restaurant.street}, New York`],
  ];
  return (
    <div className="px-5 pt-10 pb-6 text-center sm:px-8" role="status">
      <motion.svg viewBox="0 0 64 64" className="mx-auto size-16 text-brand" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <motion.circle cx="32" cy="32" r="30" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} />
        <motion.path
          d="M20 33.5l8.5 8.5L45 24.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        />
      </motion.svg>
      <h2 className="mt-5 font-display text-4xl font-semibold">Your table is booked</h2>
      <p className="mt-2 text-muted">See you soon. A real site would now email {guest.email}.</p>
      <dl className="mt-7 border-t border-line text-left">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 border-b border-line py-3">
            <dt className="shrink-0 text-muted">{k}</dt>
            <dd className="min-w-0 text-right font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => downloadCalendarFile(party, date, time)}
          className="h-12 cursor-pointer rounded-xs border border-ink font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          Add to calendar
        </button>
        <button
          type="button"
          onClick={onClose}
          className="h-12 cursor-pointer rounded-xs bg-ink font-semibold text-white transition-colors hover:bg-[#333]"
        >
          Done
        </button>
      </div>
    </div>
  );
}

function downloadCalendarFile(party: number, date: Date, time: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = (minutes: number) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(Math.floor(minutes / 60))}${pad(minutes % 60)}00`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ferraros Trattoria Demo//EN",
    "BEGIN:VEVENT",
    `UID:${date.getTime()}-${time}@ferraros.example`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;TZID=America/New_York:${stamp(time)}`,
    `DTEND;TZID=America/New_York:${stamp(Math.min(time + 105, 23 * 60 + 59))}`,
    `SUMMARY:Dinner at ${restaurant.name} (${partyLabel(party)})`,
    `LOCATION:${restaurant.street}\\, ${restaurant.city.replace(",", "\\,")}`,
    "DESCRIPTION:Demo reservation. This restaurant is fictional.",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "ferraros-reservation.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
