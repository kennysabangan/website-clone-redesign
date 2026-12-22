"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** "sheet" is a dialog on desktop and a bottom sheet on phones. "full" covers the screen. */
  variant?: "sheet" | "full";
};

/** Native <dialog> (focus trap, Escape, top layer) with a spring in and out. */
export default function Modal(props: Props) {
  return <AnimatePresence>{props.open && <Dialog {...props} />}</AnimatePresence>;
}

function Dialog({ onClose, label, children, variant = "sheet" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = ref.current;
    // In a preview frame, open without showModal() so focus stays on the case study page.
    if (document.documentElement.hasAttribute("data-embedded")) {
      dialog?.setAttribute("open", "");
      return;
    }
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      dialog?.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const full = variant === "full";
  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-transparent open:flex ${
        full ? "" : "items-end justify-center sm:items-center sm:p-6"
      }`}
      style={full ? undefined : { backgroundColor: "rgb(17 17 17 / 0.55)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className={
          full
            ? "flex h-full w-full flex-col overflow-y-auto bg-white"
            : "relative max-h-[94dvh] w-full overflow-y-auto overscroll-contain bg-white sm:max-h-full sm:max-w-[30rem] sm:rounded-lg"
        }
        initial={full ? { y: -16 } : { y: 48, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={full ? { y: -16 } : { y: 32, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
      >
        {children}
      </motion.div>
    </motion.dialog>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="grid size-11 shrink-0 cursor-pointer place-items-center">
      <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 4l12 12M16 4L4 16" />
      </svg>
    </button>
  );
}
