"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Menu,
  X,
  Globe,
  ArrowRight,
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isCollectionsPage =
    pathname?.startsWith("/collections") || pathname?.startsWith("/products");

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
    setMobileOpen(false);
    if (onFocusSearch && pathname === "/collections") {
      onFocusSearch();
    } else {
      router.push("/collections");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E5E2DA] bg-[#F8F7F3]/92 text-[#1B2420] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
          <Link href="/" className="min-w-0 focus:outline-none">
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive =
                (item.id === "collections" && isCollectionsPage) ||
                (item.id === "home" && pathname === "/");
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group relative py-1 font-sans text-[14px] font-medium transition-colors ${
                    isActive
                      ? "text-[#1F4334]"
                      : "text-[#53605A] hover:text-[#1F4334]"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="editorialNavIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#1F4334]"
                    />
                  ) : (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1F4334]/60 transition-transform duration-300 ease-editorial group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleSearchClick}
              title={t.collections.searchPlaceholder}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E2DA] bg-white text-[#1B2420] transition-colors hover:border-[#1F4334]/40 hover:text-[#1F4334] active:scale-[0.97] sm:h-9 sm:w-9"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              className="flex h-11 items-center gap-1.5 rounded-lg border border-[#E5E2DA] bg-white px-3 font-sans text-xs font-semibold text-[#1B2420] transition-colors hover:border-[#1F4334]/40 hover:text-[#1F4334] active:scale-[0.97] sm:h-9"
            >
              <Globe className="h-3.5 w-3.5 text-[#1F4334]" strokeWidth={1.5} />
              <span>{locale === "vi" ? "VI" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F4334] px-3.5 font-sans text-[13px] font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.97] sm:h-9 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {locale === "vi" ? "Báo giá" : "RFQ"}
              </span>
              {cart.length > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#9E6E3F] px-1.5 font-mono text-[11px] font-medium text-white tabular-data">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E2DA] bg-white text-[#1B2420] active:scale-[0.97] lg:hidden"
              aria-label="Open Menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Subtle 2px Deep Forest Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#1F4334] will-change-transform"
          aria-hidden="true"
        />
      </header>

      {/* Slide-Out Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[90] flex justify-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#1B2420]/45 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col border-l border-[#E5E2DA] bg-white text-[#1B2420]"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#E5E2DA] bg-[#F8F7F3] px-5">
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#53605A]">
                  {locale === "vi" ? "Danh mục" : "Navigation"}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E2DA] bg-white text-[#1B2420] active:scale-[0.97]"
                  aria-label="Close Menu"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 divide-y divide-[#EFECE5] overflow-y-auto px-5">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[52px] items-center justify-between font-sans text-[15px] font-medium text-[#1B2420] transition-colors hover:text-[#1F4334]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#808C86]"
                      strokeWidth={1.5}
                    />
                  </Link>
                ))}
              </nav>

              <div className="border-t border-[#E5E2DA] bg-[#F8F7F3] p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCartOpen(true);
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F4334] font-sans text-[14px] font-medium text-white active:scale-[0.97]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {locale === "vi" ? "Mở Giỏ Báo Giá RFQ" : "Open RFQ Cart"}
                    {cart.length > 0 ? ` (${cart.length})` : ""}
                  </span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
