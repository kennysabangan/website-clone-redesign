"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** The one transition used for state changes across the site. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const QUICK = { duration: 0.2, ease: EASE } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
