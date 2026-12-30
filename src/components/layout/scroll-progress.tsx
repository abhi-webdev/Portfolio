"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Top viewport golden-orange scroll progress indicator.
 */
export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-primary fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left"
    />
  );
}
