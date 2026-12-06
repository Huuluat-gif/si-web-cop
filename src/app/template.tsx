"use client";

import React from "react";
import { motion } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Sleek top transition hairline sweep on every route change */}
      <motion.div
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.42, ease: EDITORIAL_EASE },
          opacity: { duration: 0.3, delay: 0.32, ease: "easeOut" },
        }}
        className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2.5px] origin-left bg-gradient-to-r from-[#1F4334] via-[#9E6E3F] to-[#1F4334] will-change-transform"
        aria-hidden="true"
      />

      {/* Gentle editorial page entrance (GPU transform + opacity only) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}
