"use client";

import * as React from "react";
import { motion, type Transition } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Extra delay (seconds) before the reveal starts, for light staggering
   * between adjacent instances (e.g. the two secondary project rows). */
  delay?: number;
};

/**
 * The "floor" scroll reveal shared by About, Contact, and the secondary
 * project rows — a subtle fade + slide-up that plays once, a bit before the
 * element is fully in view. Kept deliberately generic and understated; the
 * flagship project's pipeline sequence has its own bespoke motif instead of
 * reusing this.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();

  const transition: Transition = reduceMotion
    ? { duration: 0, delay: 0 }
    : { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay };

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
