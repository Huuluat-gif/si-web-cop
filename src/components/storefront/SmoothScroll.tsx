"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function SmoothScroll() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left bg-accent will-change-transform"
      aria-hidden="true"
    />
  );
}
