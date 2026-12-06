"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  compact?: boolean;
}

export function BrandLogo({ variant = "auto", compact = false }: BrandLogoProps) {
  const { config } = useSiteConfig();
  const { logoUrl, name, shortName } = config.brand;

  const subTextColor =
    variant === "light"
      ? "text-white/70"
      : variant === "dark"
      ? "text-muted"
      : "text-muted";

  if (logoUrl) {
    return (
      <div className="flex items-center gap-3">
        <img
          src={logoUrl}
          alt={name}
          className="h-9 max-w-[160px] object-contain sm:h-10"
        />
        {!compact && (
          <div className="hidden flex-col xl:flex">
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              {shortName || name}
            </span>
            <span className={`text-[10px] uppercase tracking-[0.14em] ${subTextColor}`}>
              Company Limited
            </span>
          </div>
        )}
      </div>
    );
  }

  // Clean geometric architectural emblem when no logo is uploaded yet (no raw "SI" text box)
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
          variant === "light"
            ? "border-accent/80 bg-accent/15 text-accent"
            : "border-primary/25 bg-primary/5 text-primary"
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M16 4L27 10.5V21.5L16 28L5 21.5V10.5L16 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 9C12.5 11.5 11.2 15 12.2 18.2C14.8 17.5 17.5 15.5 19.2 12.4C20 15.4 19 18.6 16 20.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">
            {shortName || name}
          </span>
          <span
            className={`hidden text-[10px] uppercase tracking-[0.14em] sm:block ${subTextColor}`}
          >
            Company Limited
          </span>
        </div>
      )}
    </div>
  );
}
