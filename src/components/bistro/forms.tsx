"use client";

import { useState, type FormEvent } from "react";
import Modal, { CloseButton } from "@/components/Modal";
import { TextField } from "./reservation";

export function InquireButton() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const close = () => setOpen(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const button = "h-13 w-full cursor-pointer rounded-xs font-semibold text-white transition-colors";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSent(false);
          setOpen(true);
        }}
        className="h-13 cursor-pointer rounded-xs bg-ink px-10 font-semibold text-white transition-colors hover:bg-brand"
      >
        Inquire
      </button>
      <Modal open={open} onClose={close} label="Private event inquiry">
        <div className="flex items-center justify-between border-b border-line py-2 pr-2 pl-5 sm:pl-6">
          <h2 className="font-display text-2xl font-semibold">Private events</h2>
          <CloseButton onClick={close} />
        </div>
        {sent ? (
          <div className="px-5 py-10 sm:px-6" role="status">
            <p className="font-display text-4xl leading-tight font-medium">Thank you. We&apos;ll be in touch.</p>
            <p className="mt-3 text-muted">
              On a real site this lands in the events inbox. This is a demo, so nothing was sent.
            </p>
            <button type="button" onClick={close} className={`${button} mt-8 bg-ink hover:bg-[#333]`}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 px-5 pt-5 pb-6 sm:px-6">
            <TextField label="Name" name="name" autoComplete="name" required pattern=".*\S.*" />
            <TextField label="Email" name="email" type="email" autoComplete="email" required />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Date" name="date" type="date" required />
              <TextField label="Guests" name="guests" type="number" inputMode="numeric" min={10} max={60} placeholder="10 to 60" required />
            </div>
            <label className="block text-sm font-medium">
              What are you planning?
              <textarea
                name="message"
                rows={3}
                className="mt-1.5 block w-full rounded border border-line px-3 py-2.5 text-base focus-visible:border-ink focus-visible:outline-offset-0"
              />
            </label>
            <button type="submit" className={`${button} mt-2 bg-brand hover:bg-brand-dark`}>
              Send inquiry
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}

export function Newsletter() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <p role="status" className="mt-4 flex min-h-12 items-center font-medium">
        You&apos;re on the list. (Demo only, nothing was sent.)
      </p>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="mt-4 flex"
    >
      <input
        type="email"
        required
        aria-label="Email address"
        placeholder="Email address"
        autoComplete="email"
        className="h-12 min-w-0 flex-1 rounded-l border border-r-0 border-line px-3 text-base placeholder:text-[#767676] focus-visible:border-ink focus-visible:outline-offset-0"
      />
      <button type="submit" className="h-12 cursor-pointer rounded-r-xs bg-ink px-5 font-semibold text-white transition-colors hover:bg-brand">
        Sign up
      </button>
    </form>
  );
}
