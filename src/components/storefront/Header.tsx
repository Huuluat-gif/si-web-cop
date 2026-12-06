"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { BrandLogo } from "@/components/shared/BrandLogo";

interface HeaderProps {
  onFocusSearch?: () => void;
}

export function Header({ onFocusSearch }: HeaderProps) {
  const { config, locale, toggleLocale, cart, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCollectionsPage =
    pathname?.startsWith("/collections") || pathname?.startsWith("/products");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "home", label: t.nav.home, href: "/", visible: true },
    {
      id: "featured",
      label: t.nav.featured,
      href: "/#featured",
      visible: config.sections.featured,
    },
    {
      id: "about",
      label: t.nav.about,
      href: "/#about",
      visible: config.sections.about,
    },
    {
      id: "collections",
      label: t.nav.collections,
      href: "/collections",
      visible: config.sections.collections,
    },
    {
      id: "logistics",
      label: t.nav.logistics,
      href: "/#logistics",
      visible: config.sections.logistics,
    },
    { id: "contact", label: t.nav.contact, href: "/#contact", visible: true },
  ].filter((item) => item.visible);

  const handleSearchClick = () => {
    if (onFocusSearch && pathname === "/collections") {
      onFocusSearch();
    } else {
      router.push("/collections");
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--border-hairline)] bg-[var(--bg-card)] py-3 text-[var(--ink-primary)]"
          : "border-b border-white/15 bg-[#141413]/75 py-4 text-[#FAF9F6]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <BrandLogo variant={scrolled ? "dark" : "light"} />
        </Link>

        {/* Swiss Hairline Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive =
              (item.id === "collections" && isCollectionsPage) ||
              (item.id === "home" && pathname === "/");
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  scrolled
                    ? isActive
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    : isActive
                    ? "text-[#FAF9F6]"
                    : "text-[#FAF9F6]/70 hover:text-[#FAF9F6]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[var(--accent-primary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls — Flat 1px Hairline Geometry */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSearchClick}
            title={t.collections.searchPlaceholder}
            className={`flex h-9 w-9 items-center justify-center rounded-none border transition-colors active:scale-[0.98] ${
              scrolled
                ? "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                : "border-white/25 text-[#FAF9F6] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            }`}
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className={`flex h-9 items-center gap-1.5 rounded-none border px-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors active:scale-[0.98] ${
              scrolled
                ? "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                : "border-white/25 text-[#FAF9F6] hover:border-[var(--accent-primary)]"
            }`}
          >
            <Globe
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              strokeWidth={1.5}
            />
            <span>{locale === "vi" ? "VI" : "EN"}</span>
          </button>

          <Link
            href="/admin"
            title={t.nav.admin}
            className={`hidden h-9 items-center gap-1.5 rounded-none border px-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors sm:flex ${
              scrolled
                ? "border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                : "border-white/25 text-[#FAF9F6]/80 hover:border-[var(--accent-primary)] hover:text-[#FAF9F6]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>CMS</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-9 items-center gap-2 rounded-none bg-[var(--accent-primary)] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden sm:inline">RFQ</span>
            {cart.length > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center bg-[#141413]/25 px-1 font-mono text-[10px] font-semibold text-[#FAF9F6] tabular-data">
                {cart.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center rounded-none border lg:hidden ${
              scrolled
                ? "border-[var(--border-hairline)] text-[var(--ink-primary)]"
                : "border-white/25 text-[#FAF9F6]"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Flat Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)] lg:hidden">
          <div className="flex flex-col divide-y divide-[var(--border-hairline)] px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--status-organic)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{t.nav.admin} (/admin)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
