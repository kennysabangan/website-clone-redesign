"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { type QuoteService, restaurant, services } from "@/lib/ferraros";
import { QUOTE_EVENT } from "./QuoteButton";

type Field = "date" | "name" | "email" | "phone";
type Errors = Partial<Record<Field, string>>;

const EXTRAS = [
  { id: "wine", label: "Wine pairing", perPerson: 14 },
  { id: "dessert", label: "Dessert table", perPerson: 6 },
];

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" });
}

const input =
  "mt-1.5 block h-12 w-full min-w-0 rounded-md border bg-white px-3 text-base text-espresso placeholder:text-stone-500 focus:border-tomato focus:ring-2 focus:ring-tomato/20 focus:outline-none";

export default function QuoteDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  // The page is prerendered, so today's date is only known in the browser.
  const today = useSyncExternalStore(() => () => {}, todayIso, () => "");

  const [serviceId, setServiceId] = useState<QuoteService>("dinner");
  const [guests, setGuests] = useState(24);
  const [extras, setExtras] = useState<string[]>([]);
  const [values, setValues] = useState<Record<Field | "notes", string>>({ date: "", name: "", email: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const service = services.find((s) => s.id === serviceId)!;
  const perPerson = service.perPerson + EXTRAS.filter((e) => extras.includes(e.id)).reduce((n, e) => n + e.perPerson, 0);
  const total = perPerson * guests;

  function chooseService(id: QuoteService) {
    const next = services.find((s) => s.id === id)!;
    setServiceId(id);
    setGuests((g) => Math.min(next.max, Math.max(next.min, g)));
  }

  useEffect(() => {
    const open = (e: Event) => {
      const id = (e as CustomEvent<QuoteService | undefined>).detail;
      if (id) chooseService(id);
      setStatus((s) => (s === "done" ? "idle" : s));
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener(QUOTE_EVENT, open);
    return () => window.removeEventListener(QUOTE_EVENT, open);
  }, []);

  useEffect(() => {
    if (status === "done") doneHeading.current?.focus();
  }, [status]);

  function check(field: Field, v: string): string | undefined {
    if (field === "date") {
      if (!v) return "Choose a date. A rough one is fine.";
      if (v < today) return "That date has passed. Choose a later one.";
    }
    if (field === "name" && v.trim().length < 2) return "Add your name so we know who to reply to.";
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "Enter a full email address, like name@example.com.";
    if (field === "phone" && v.trim() && v.replace(/\D/g, "").length < 10) return "Enter 10 digits, or leave this blank.";
  }

  function set(field: Field | "notes", v: string) {
    setValues((s) => ({ ...s, [field]: v }));
    // Once a field has an error, re-check as the visitor fixes it.
    if (field !== "notes" && errors[field]) setErrors((s) => ({ ...s, [field]: check(field, v) }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    for (const f of ["date", "name", "email", "phone"] as Field[]) {
      const msg = check(f, values[f]);
      if (msg) next[f] = msg;
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // Demo mode: nothing leaves the browser. A real build would POST to a form or CRM endpoint here.
    setTimeout(() => setStatus("done"), 700);
  }

  const field = (name: Field, label: string, type: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block min-w-0">
      <span className="text-sm font-semibold">{label}</span>
      <input
        name={name}
        type={type}
        value={values[name]}
        onChange={(e) => set(name, e.target.value)}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `quote-${name}-error` : undefined}
        className={`${input} ${errors[name] ? "border-tomato bg-tomato-soft" : "border-stone-400"}`}
        {...extra}
      />
      {errors[name] && (
        <span id={`quote-${name}-error`} className="mt-1.5 block text-sm font-medium text-tomato" role="alert">
          {errors[name]}
        </span>
      )}
    </label>
  );

  const summary = (
    <dl className="divide-y divide-stone-200 border-y border-stone-200 text-[15px]">
      {[
        ["Event", service.short],
        ["Date", values.date ? prettyDate(values.date) : ""],
        ["Guests", String(guests)],
        ["Extras", EXTRAS.filter((e) => extras.includes(e.id)).map((e) => e.label).join(", ") || "None"],
        ["Food estimate", money(total)],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-3">
          <dt className="text-stone-600">{k}</dt>
          <dd className="text-right font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quote-title"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="drawer fixed inset-x-0 top-auto bottom-0 m-0 h-[92dvh] max-h-none w-full max-w-none overflow-hidden rounded-t-xl bg-white p-0 text-espresso sm:inset-y-0 sm:right-0 sm:left-auto sm:h-dvh sm:max-w-[31rem] sm:rounded-none"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 py-3 pr-3 pl-5 sm:pl-7">
          <h2 id="quote-title" className="font-display text-2xl">
            {status === "done" ? "Request received" : "Get an event quote"}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close quote form"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md hover:bg-stone-100"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {status === "done" ? (
          <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-7">
            <h3 ref={doneHeading} tabIndex={-1} className="font-display text-4xl leading-tight text-balance outline-none">
              Grazie, {values.name.trim().split(" ")[0]}. We&apos;ll be in touch.
            </h3>
            <p className="mt-4 mb-7 leading-relaxed text-stone-700">
              You&apos;ll get a menu and a final price at <strong className="wrap-anywhere">{values.email.trim()}</strong> within one
              business day.
            </p>
            {summary}
            <p className="mt-6 rounded-md bg-linen px-4 py-3 text-sm text-stone-700">
              This is a demo, so nothing was sent and your details stayed in this browser.
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="mt-6 min-h-12 w-full rounded-md bg-tomato px-6 font-semibold text-white hover:bg-tomato-dark"
            >
              Back to the site
            </button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              <fieldset>
                <legend className="text-sm font-semibold">What are you planning?</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {services.map((s) => (
                    <label
                      key={s.id}
                      className="flex min-h-14 cursor-pointer items-center justify-center rounded-md border border-stone-400 px-2 text-center text-sm leading-tight font-semibold has-checked:border-tomato has-checked:bg-tomato-soft has-checked:text-tomato-dark has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.id}
                        checked={s.id === serviceId}
                        onChange={() => chooseService(s.id)}
                        className="sr-only"
                      />
                      {s.short}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <div className="flex items-baseline justify-between text-sm font-semibold">
                  <label htmlFor="quote-guests">Guests</label>
                  <output htmlFor="quote-guests" className="font-display text-2xl tabular-nums">{guests}</output>
                </div>
                <input
                  id="quote-guests"
                  type="range"
                  name="guests"
                  min={service.min}
                  max={service.max}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1 h-11 w-full cursor-pointer accent-tomato"
                />
                <div className="flex justify-between text-sm text-stone-600" aria-hidden="true">
                  <span>{service.min}</span>
                  <span>{service.max}</span>
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold">Extras</legend>
                <div className="mt-1 divide-y divide-stone-200 border-y border-stone-200">
                  {EXTRAS.map((x) => (
                    <label key={x.id} className="flex min-h-12 cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={extras.includes(x.id)}
                        onChange={() => setExtras((s) => (s.includes(x.id) ? s.filter((i) => i !== x.id) : [...s, x.id]))}
                        className="h-5 w-5 accent-tomato"
                      />
                      <span className="flex-1">{x.label}</span>
                      <span className="text-sm text-stone-600">+{money(x.perPerson)} per person</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {field("date", "Event date", "date", { min: today || undefined })}
              {field("name", "Your name", "text", { autoComplete: "name" })}
              {field("email", "Email", "email", { autoComplete: "email", inputMode: "email" })}
              {field("phone", "Phone (optional)", "tel", { autoComplete: "tel" })}

              <label className="block">
                <span className="text-sm font-semibold">Anything we should know? (optional)</span>
                <textarea
                  name="notes"
                  rows={3}
                  value={values.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Allergies, timing, a favorite dish"
                  className={`${input} h-auto border-stone-400 py-2.5`}
                />
              </label>
              <p className="text-sm text-stone-600">
                Prefer to talk? Call{" "}
                <a href={restaurant.phoneHref} className="font-semibold text-espresso underline underline-offset-4">
                  {restaurant.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="border-t border-stone-200 bg-linen px-5 py-4 sm:px-7">
              <div className="flex items-end justify-between gap-4" aria-live="polite">
                <p className="text-sm leading-snug text-stone-700">
                  Food estimate
                  <br />
                  {money(perPerson)} per person, before tax
                </p>
                <p className="font-display text-3xl tabular-nums">{money(total)}</p>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-3 min-h-12 w-full rounded-md bg-tomato px-6 font-semibold text-white transition-colors hover:bg-tomato-dark disabled:opacity-70"
              >
                {status === "sending" ? "Sending your request" : "Request this quote"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
