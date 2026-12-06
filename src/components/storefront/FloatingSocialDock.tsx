"use client";

import React from "react";
import { MessageCircle, Phone, Send, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export function FloatingSocialDock() {
  const { config, isCartOpen, setCartOpen } = useSiteConfig();
  const { socials, contactPhone } = config.brand;

  if (isCartOpen) return null;

  return (
    <div className="fixed bottom-20 right-3 z-40 flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-card)] sm:bottom-6 sm:right-5">
      {socials.whatsapp && (
        <a
          href={socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp Direct"
          className="flex h-10 w-10 items-center justify-center border-b border-[var(--border-hairline)] bg-[var(--status-organic)] text-[#FAF9F6] transition-colors hover:bg-[#141413] active:scale-[0.98] sm:h-11 sm:w-11"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
        </a>
      )}

      {socials.zalo && (
        <a
          href={socials.zalo}
          target="_blank"
          rel="noopener noreferrer"
          title="Zalo Official"
          className="flex h-10 w-10 items-center justify-center border-b border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface)] active:scale-[0.98] sm:h-11 sm:w-11"
        >
          <Send className="h-4 w-4" strokeWidth={1.5} />
        </a>
      )}

      {contactPhone && (
        <a
          href={`tel:${contactPhone.replace(/\s+/g, "")}`}
          title={contactPhone}
          className="hidden h-11 w-11 items-center justify-center border-b border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface)] active:scale-[0.98] sm:flex"
        >
          <Phone className="h-4 w-4" strokeWidth={1.5} />
        </a>
      )}

      <button
        type="button"
        onClick={() => setCartOpen(true)}
        title="Request Quote (RFQ)"
        className="flex h-10 w-10 items-center justify-center bg-[var(--accent-primary)] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:h-11 sm:w-11"
      >
        <FileText className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
