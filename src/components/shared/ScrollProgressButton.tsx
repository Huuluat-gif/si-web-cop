"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollProgressButton() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-6 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#1F4334] shadow-md backdrop-blur-sm transition-colors hover:bg-[#1F4334] hover:text-white active:scale-[0.94] sm:bottom-8 sm:left-7"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 44 44"
          >
            <circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="#E5E2DA"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="#9E6E3F"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp
            className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
