"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Send, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export function FloatingSocialDock() {
  const { config, isCartOpen, setCartOpen } = useSiteConfig();
  const { socials, contactPhone } = config.brand;

  // Avoid overlapping mobile drawers
  if (isCartOpen) return null;

  return (
    <div className="fixed bottom-20 right-3 z-40 flex flex-col gap-2 sm:bottom-6 sm:right-5 sm:gap-2.5">
      {socials.whatsapp && (
        <motion.a
          href={socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.94 }}
          title="WhatsApp Direct"
          className="group flex h-10 w-10 items-center justify-center border border-white/20 bg-[#128C7E] text-white shadow-lg transition-all sm:h-11 sm:w-11 sm:hover:w-auto sm:hover:gap-2 sm:hover:px-3.5"
        >
          <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          <span className="hidden text-xs font-bold uppercase tracking-wider sm:group-hover:inline">
            WhatsApp
          </span>
        </motion.a>
      )}

      {socials.zalo && (
        <motion.a
          href={socials.zalo}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.94 }}
          title="Zalo Official"
          className="group flex h-10 w-10 items-center justify-center border border-white/20 bg-[#0068FF] text-white shadow-lg transition-all sm:h-11 sm:w-11 sm:hover:w-auto sm:hover:gap-2 sm:hover:px-3.5"
        >
          <Send className="h-4 w-4 shrink-0" />
          <span className="hidden text-xs font-bold uppercase tracking-wider sm:group-hover:inline">
            Zalo
          </span>
        </motion.a>
      )}

      {contactPhone && (
        <motion.a
          href={`tel:${contactPhone.replace(/\s+/g, "")}`}
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.94 }}
          title={contactPhone}
          className="group hidden h-11 w-11 items-center justify-center border border-ink/15 bg-primary text-white shadow-lg transition-all sm:flex sm:hover:w-auto sm:hover:gap-2 sm:hover:px-3.5"
          style={{ color: "var(--primary-fg)" }}
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="hidden text-xs font-bold tracking-wider sm:group-hover:inline">
            {contactPhone}
          </span>
        </motion.a>
      )}

      <motion.button
        type="button"
        onClick={() => setCartOpen(true)}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.94 }}
        title="Request Quote (RFQ)"
        className="group flex h-10 w-10 items-center justify-center border border-white/20 bg-accent shadow-lg transition-all sm:h-11 sm:w-11 sm:hover:w-auto sm:hover:gap-2 sm:hover:px-3.5"
        style={{ color: "var(--accent-fg)" }}
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span className="hidden text-xs font-bold uppercase tracking-wider sm:group-hover:inline">
          RFQ
        </span>
      </motion.button>
    </div>
  );
}
