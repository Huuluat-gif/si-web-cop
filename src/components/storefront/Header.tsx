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
          ? "border-b border-[var(--border-hairline)] bg-surface py-3 text-ink shadow-sm"
          : "border-b border-white/15 bg-[#111512]/80 py-4 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <BrandLogo variant={scrolled ? "dark" : "light"} />
        </Link>

        {/* Clean Architectural Navigation (Zero layoutId jank) */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive =
              (item.id === "collections" && isCollectionsPage) ||
              (item.id === "home" && pathname === "/");
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  scrolled
                    ? isActive
                      ? "text-accent"
                      : "text-ink/75 hover:text-accent"
                    : isActive
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSearchClick}
            title={t.collections.searchPlaceholder}
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${
              scrolled
                ? "border-[var(--border-hairline)] text-ink hover:border-accent hover:text-accent"
                : "border-white/25 text-white hover:border-accent hover:text-accent"
            }`}
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className={`flex h-9 items-center gap-1.5 border px-3 text-[11px] font-bold uppercase tracking-wider transition-colors ${
              scrolled
                ? "border-[var(--border-hairline)] text-ink hover:border-accent"
                : "border-white/25 text-white hover:border-accent"
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-accent" />
            <span>{locale === "vi" ? "VI" : "EN"}</span>
          </button>

          <Link
            href="/admin"
            title={t.nav.admin}
            className={`hidden h-9 items-center gap-1.5 border px-3 text-[11px] font-bold uppercase tracking-wider transition-colors sm:flex ${
              scrolled
                ? "border-[var(--border-hairline)] text-muted hover:border-accent hover:text-accent"
                : "border-white/25 text-white/85 hover:border-accent hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>CMS</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn-shimmer relative flex h-9 items-center gap-2 bg-accent px-4 text-[11px] font-bold uppercase tracking-wider shadow-sm transition-transform active:scale-95"
            style={{ color: "var(--accent-fg)" }}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">RFQ</span>
            {cart.length > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center bg-black/25 px-1 font-mono text-[10px] font-bold text-white">
                {cart.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center border lg:hidden ${
              scrolled
                ? "border-[var(--border-hairline)] text-ink"
                : "border-white/25 text-white"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Lightweight Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-surface text-ink shadow-lg lg:hidden">
          <div className="flex flex-col divide-y divide-[var(--border-hairline)] px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-primary"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{t.nav.admin} (/admin)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
