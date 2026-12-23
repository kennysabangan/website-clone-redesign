"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { QUICK } from "./Motion";

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** "sheet" is a dialog on desktop and a bottom sheet on phones. "full" covers the screen. */
  variant?: "sheet" | "full";
};

/** Native <dialog> (focus trap, Escape, top layer) with a short slide in and out. */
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
      style={full ? undefined : { backgroundColor: "rgb(17 24 39 / 0.5)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={QUICK}
    >
      <motion.div
        className={
          full
            ? "flex h-full w-full flex-col overflow-y-auto bg-white"
            : "relative max-h-[94dvh] w-full overflow-y-auto overscroll-contain bg-white sm:max-h-full sm:max-w-[30rem] sm:rounded-lg"
        }
        initial={{ y: full ? -8 : 16 }}
        animate={{ y: 0 }}
        exit={{ y: full ? -8 : 16 }}
        transition={QUICK}
      >
        {children}
      </motion.div>
    </motion.dialog>
  );
}

/** Title row that stays in view while a long form scrolls. */
export function ModalHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white py-2 pr-2 pl-5 sm:pl-6">
      <h2 className="text-lg font-semibold tracking-[-0.015em]">{title}</h2>
      <CloseButton onClick={onClose} />
    </div>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="grid size-11 shrink-0 cursor-pointer place-items-center">
      <X size={18} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
