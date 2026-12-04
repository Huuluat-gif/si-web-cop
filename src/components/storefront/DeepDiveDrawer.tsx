"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface DeepDiveDrawerProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

export function DeepDiveDrawer({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: DeepDiveDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[82] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-hairline)] bg-surface shadow-2xl"
          >
            {/* Sticky Editorial Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-bg px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-[1px] w-7 bg-accent" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    {eyebrow}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-ink sm:text-2xl">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-surface text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Deep-Dive Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              {children}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
