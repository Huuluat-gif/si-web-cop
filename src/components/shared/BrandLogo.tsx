"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  compact?: boolean;
}

export function BrandLogo({
  variant = "auto",
  compact = false,
}: BrandLogoProps) {
  const { config } = useSiteConfig();
  const { logoUrl, name, shortName } = config.brand;

  const resolvedLogo = logoUrl || "/images/logo-si.png";
  const isLight = variant === "light";

  const mainTextColor = isLight ? "text-white" : "text-[#1B2420]";
  const subTextColor = isLight ? "text-white/70" : "text-[#53605A]";

  return (
    <div className="notranslate flex items-center gap-2.5 sm:gap-3">
      <div
        className={`flex shrink-0 items-center justify-center ${
          isLight
            ? "h-10 w-10 rounded-xl bg-white/95 p-1.5 shadow-sm"
            : "h-10 w-10 sm:h-11 sm:w-11"
        }`}
      >
        <img
          src={resolvedLogo}
          alt={name}
          className="h-full w-full object-contain"
        />
      </div>

      {!compact && (
        <div className="flex min-w-0 flex-col">
          <span
            className={`truncate font-sans text-xs font-semibold uppercase tracking-[0.14em] sm:text-[13px] ${mainTextColor}`}
          >
            {shortName || name}
          </span>
          <span
            className={`hidden truncate font-sans text-[10px] uppercase tracking-[0.14em] sm:block ${subTextColor}`}
          >
            Company Limited
          </span>
        </div>
      )}
    </div>
  );
}
