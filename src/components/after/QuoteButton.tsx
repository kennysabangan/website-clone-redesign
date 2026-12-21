"use client";

import type { ReactNode } from "react";
import type { QuoteService } from "@/lib/ferraros";

export const QUOTE_EVENT = "ferraros:quote";

/** Opens the quote drawer from anywhere on the page, optionally with a service already chosen. */
export default function QuoteButton({
  service,
  className,
  children,
}: {
  service?: QuoteService;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: service }))}
    >
      {children}
    </button>
  );
}
