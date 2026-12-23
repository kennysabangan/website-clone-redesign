"use client";

import { Menu as MenuIcon } from "lucide-react";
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
      <span className="block pl-[0.12em] text-xl leading-none font-semibold tracking-[0.12em] whitespace-nowrap max-[359px]:text-base md:text-2xl">
        FERRARO&apos;S
      </span>
      <span className="mt-1.5 block text-xs leading-none text-muted whitespace-nowrap">
        New York, since 1998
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
          <MenuIcon size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <a href="#top" className="flex min-h-11 items-center">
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
              className="border-b border-line py-4 text-2xl font-semibold tracking-[-0.02em]"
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
