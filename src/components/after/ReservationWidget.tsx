"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

const PARTY_SIZES = ["2", "3", "4", "5", "6+"];
const TIMES = ["5:00", "5:30", "6:00", "6:30", "7:00", "7:30", "8:00", "8:30"];
// Pretend a couple of slots are already taken so the widget feels real.
const TAKEN = new Set(["6:30", "7:30"]);

function toInputDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function ReservationWidget() {
  // Today's date only exists on the client (the page is prerendered), so read it without a hydration mismatch.
  const today = useSyncExternalStore(
    () => () => {},
    () => toInputDate(new Date()),
    () => "",
  );
  const [picked, setDate] = useState("");
  const date = picked || today;
  const minDate = today || undefined;
  const [party, setParty] = useState("2");
  const [time, setTime] = useState("7:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const prettyDate = useMemo(() => {
    if (!date) return "";
    const [y, m, d] = date.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }, [date]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please add the name for the reservation.");
    if (phone.replace(/\D/g, "").length < 7) return setError("Please add a phone number so we can text your confirmation.");
    setError("");
    setStatus("sending");
    // Demo mode: no backend required. A real build would POST to a booking API here.
    setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    return (
      <div className="rounded-lg bg-white p-6 text-center ring-1 ring-stone-200 sm:p-8" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-3xl text-espresso">You&apos;re booked, {name.split(" ")[0]}!</h3>
        <p className="mt-2 text-stone-600">
          Table for {party} on {prettyDate} at {time} pm. A confirmation text is on its way to {phone}.
        </p>
        <p className="mt-4 rounded-md bg-linen px-4 py-2 text-xs text-stone-600">
          Demo only: no reservation was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setPhone("");
          }}
          className="mt-5 min-h-11 text-sm font-semibold text-tomato underline underline-offset-4"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  const chip =
    "min-h-12 rounded-md border text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tomato";

  return (
    <form onSubmit={submit} className="rounded-lg bg-white p-5 ring-1 ring-stone-200 sm:p-7" noValidate>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-3xl text-espresso">Reserve a table</h3>
        <p className="text-sm text-stone-600">Takes about 30 seconds</p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className="block text-sm font-medium text-stone-700">Date</span>
          <input
            type="date"
            required
            value={date}
            min={minDate}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 block h-12 w-full min-w-0 rounded-md border border-stone-400 bg-white px-3 text-base text-stone-900 focus:border-tomato focus:ring-2 focus:ring-tomato/20 focus:outline-none"
          />
        </label>
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium text-stone-700">Guests</legend>
          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            {PARTY_SIZES.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={party === p}
                onClick={() => setParty(p)}
                className={`${chip} ${party === p ? "border-tomato bg-tomato text-white" : "border-stone-400 bg-white text-stone-800 hover:border-stone-600"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-stone-700">Time (pm)</legend>
        <div className="mt-1.5 grid grid-cols-4 gap-1.5">
          {TIMES.map((t) => {
            const taken = TAKEN.has(t);
            return (
              <button
                key={t}
                type="button"
                disabled={taken}
                aria-pressed={time === t}
                onClick={() => setTime(t)}
                className={`${chip} ${
                  taken
                    ? "cursor-not-allowed border-dashed border-stone-200 bg-stone-50 text-stone-400 line-through"
                    : time === t
                      ? "border-tomato bg-tomato text-white"
                      : "border-stone-400 bg-white text-stone-800 hover:border-stone-600"
                }`}
              >
                {t}
                {taken && <span className="sr-only"> (fully booked)</span>}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className="block text-sm font-medium text-stone-700">Name</span>
          <input
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={error.includes("name")}
            placeholder="Your name"
            className="mt-1.5 block h-12 w-full min-w-0 rounded-md border border-stone-400 px-3 text-base text-stone-900 placeholder:text-stone-500 focus:border-tomato focus:ring-2 focus:ring-tomato/20 focus:outline-none"
          />
        </label>
        <label className="block min-w-0">
          <span className="block text-sm font-medium text-stone-700">Mobile number</span>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={error.includes("phone")}
            placeholder="(555) 555-0123"
            className="mt-1.5 block h-12 w-full min-w-0 rounded-md border border-stone-400 px-3 text-base text-stone-900 placeholder:text-stone-500 focus:border-tomato focus:ring-2 focus:ring-tomato/20 focus:outline-none"
          />
        </label>
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-tomato" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 flex min-h-13 w-full items-center justify-center rounded-md bg-tomato px-6 py-3.5 text-base font-semibold text-white transition hover:bg-tomato-dark disabled:opacity-70"
      >
        {status === "sending" ? "Holding your table…" : `Book table for ${party} at ${time} pm`}
      </button>
      <p className="mt-3 text-center text-xs text-stone-600">
        Free cancellation up to 2 hours before. Parties of 7+ call{" "}
        <a href="tel:+15550142290" className="font-semibold text-stone-800 underline underline-offset-2">
          (555) 014-2290
        </a>
        .
      </p>
    </form>
  );
}
