"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image, { type ImageProps } from "next/image";
import { useRef } from "react";

/** Photo that drifts at most 30px while it scrolls past. Desktop only, off with reduced motion. */
export default function Parallax({ className = "", ...image }: ImageProps & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-15, 15]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-4 max-lg:transform-none!">
        <Image {...image} alt={image.alt} fill className="object-cover" />
      </motion.div>
    </div>
  );
}
