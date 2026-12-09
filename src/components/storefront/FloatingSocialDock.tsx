"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Send, FileText, X, MessageSquare } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FloatingSocialDock() {
  const { config, locale, isCartOpen, setCartOpen } = useSiteConfig();
  const { socials, contactPhone } = config.brand;
  // Collapsed to 1 tidy button on mobile so it never covers 2-col product cards
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(window.innerWidth >= 768);
  }, []);

  if (isCartOpen) return null;

  const actions = [
    socials.whatsapp
      ? {
          id: "whatsapp",
          label: "WhatsApp Direct",
          href: socials.whatsapp,
          external: true,
          bg: "bg-[#1F4334] hover:bg-[#1B2420] text-[#FFFFFF]",
          icon: MessageCircle,
          pulse: true,
        }
      : null,
    socials.zalo
      ? {
          id: "zalo",
          label: "Zalo Official",
          href: socials.zalo,
          external: true,
          bg: "bg-[#FFFFFF] hover:bg-[#EFECE5] text-[#1B2420]",
          icon: Send,
          pulse: false,
        }
      : null,
    contactPhone
      ? {
          id: "phone",
          label: contactPhone,
          href: `tel:${contactPhone.replace(/\s+/g, "")}`,
          external: false,
          bg: "bg-[#FFFFFF] hover:bg-[#EFECE5] text-[#1B2420]",
          icon: Phone,
          pulse: false,
        }
      : null,
    {
      id: "rfq",
      label: locale === "vi" ? "Gửi Yêu Cầu Báo Giá" : "Request Quote (RFQ)",
      onClick: () => setCartOpen(true),
      bg: "bg-[#1F4334] hover:bg-[#163226] text-[#FFFFFF]",
      icon: FileText,
      pulse: false,
    },
  ].filter(Boolean) as Array<{
    id: string;
    label: string;
    href?: string;
    external?: boolean;
    onClick?: () => void;
    bg: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    pulse: boolean;
  }>;

  return (
    <div className="fixed bottom-20 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-5">
      {/* Animated Fan-Out Action Buttons */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="flex flex-col items-end gap-1.5"
          >
            {actions.map((item, idx) => {
              const Icon = item.icon;
              const commonClass = `group relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E2DA] transition-colors duration-200 ${item.bg}`;

              const tooltip = (
                <span className="swiss-label pointer-events-none absolute right-full mr-2.5 hidden whitespace-nowrap rounded-xl border border-[#E5E2DA] bg-[#1B2420] px-3 py-1.5 text-[#FFFFFF] opacity-0 translate-x-2 transition-all duration-200 ease-editorial group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
                  {item.label}
                </span>
              );

              const pulseDot = item.pulse ? (
                <span className="pointer-events-none absolute -right-1 -top-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#FFFFFF] bg-emerald-500" />
                </span>
              ) : null;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 14 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.94 }}
                >
                  {item.onClick ? (
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-label={item.label}
                      className={commonClass}
                    >
                      {tooltip}
                      {pulseDot}
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className={commonClass}
                    >
                      {tooltip}
                      {pulseDot}
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Master Toggle Button with Subtle Attention Ring when Collapsed */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? "Collapse contact bar" : "Open contact bar"}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#1B2420] bg-[#1B2420] text-[#FFFFFF] transition-colors hover:border-[#1F4334] hover:bg-[#1F4334]"
      >
        {!expanded && (
          <span className="pointer-events-none absolute -inset-1 animate-ping rounded-xl border border-[#1F4334]/50 opacity-50" />
        )}
        <motion.span
          animate={{ rotate: expanded ? 0 : 180 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="flex items-center justify-center"
        >
          {expanded ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
          )}
        </motion.span>
      </motion.button>
    </div>
  );
}
