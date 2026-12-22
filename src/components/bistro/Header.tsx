"use client";

import { useState } from "react";
import Modal, { CloseButton } from "@/components/Modal";
import { restaurant } from "@/lib/bistro";
import { ReserveButton } from "./reservation";

const LINKS = [
  ["#menu", "Menu"],
  ["#about", "About"],
  ["#events", "Private Events"],
] as const;

function Wordmark() {
  return (
    <span className="block text-center">
      <span className="block pl-[0.14em] font-display text-[1.65rem] leading-none max-[359px]:text-[1.3rem] font-semibold tracking-[0.14em] whitespace-nowrap md:text-[2rem]">
        FERRARO&apos;S
      </span>
      <span className="mt-1 block pl-[0.2em] text-[10px] leading-none font-medium tracking-[0.2em] whitespace-nowrap">
        EST. 1998 &middot; NEW YORK
      </span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6 md:h-20 lg:px-10">
        <nav aria-label="Main" className="hidden gap-7 text-sm font-medium md:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-[6px] hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="grid size-11 cursor-pointer place-items-center justify-self-start md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 8h18M3 16h18" />
          </svg>
        </button>
        <a href="#top">
          <Wordmark />
        </a>
        <ReserveButton className="h-11 justify-self-end rounded-xs border border-ink px-3.5 text-sm font-semibold max-[359px]:px-2.5 transition-colors hover:bg-ink hover:text-white md:px-7">
          Reserve
        </ReserveButton>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Menu" variant="full">
        <div className="grid h-16 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-line px-3">
          <CloseButton onClick={() => setOpen(false)} label="Close menu" />
          <Wordmark />
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-6 pt-6">
          {[...LINKS, ["#gallery", "Gallery"], ["#visit", "Hours & Location"]].map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                // Wait for the dialog to release the page before scrolling it.
                setTimeout(() => document.querySelector(href)?.scrollIntoView(), 260);
              }}
              className="border-b border-line py-4 font-display text-4xl font-medium"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="mt-auto px-6 pt-10 pb-8 text-muted">
          <p>
            {restaurant.street}, New York
            <br />
            Dinner, Tuesday to Sunday
          </p>
          <a href={restaurant.phoneHref} className="mt-1 inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">
            {restaurant.phone}
          </a>
        </div>
      </Modal>
    </header>
  );
}
