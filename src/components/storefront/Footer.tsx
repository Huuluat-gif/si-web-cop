"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  UserCheck,
  Building2,
  Send,
  SlidersHorizontal,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

export function Footer() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const { brand } = config;

  const socialEntries = [
    { label: "WhatsApp", url: brand.socials.whatsapp },
    { label: "Zalo", url: brand.socials.zalo },
    { label: "Facebook", url: brand.socials.facebook },
    { label: "LinkedIn", url: brand.socials.linkedin },
    { label: "Instagram", url: brand.socials.instagram },
    { label: "YouTube", url: brand.socials.youtube },
    { label: "TikTok", url: brand.socials.tiktok },
  ].filter((s) => s.url && s.url.trim().length > 0);

  return (
    <footer id="contact" className="scroll-mt-20 bg-[#0E1511] text-white">
      {/* Architectural CTA Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                {brand.name}
              </span>
              <h2 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                {t.footer.quickRfqTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                {t.footer.quickRfqSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setCartOpen(true)}
                className="btn-shimmer inline-flex items-center gap-2.5 bg-accent px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] shadow-lg"
                style={{ color: "var(--accent-fg)" }}
              >
                <Send className="h-4 w-4" />
                <span>{t.footer.openCartBtn}</span>
              </motion.button>

              {brand.socials.whatsapp && (
                <motion.a
                  href={brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 border border-white/25 bg-white/5 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle className="h-4 w-4 text-accent" />
                  <span>{t.footer.whatsappBtn}</span>
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Corporate Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  className="h-10 w-10 object-cover ring-1 ring-white/20"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center border border-accent bg-accent/15 text-xs font-extrabold tracking-widest text-accent">
                  SI
                </div>
              )}
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {brand.name}
                </p>
                <span className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-accent">
                  {brand.mode === "company" ? (
                    <Building2 className="h-3 w-3" />
                  ) : (
                    <UserCheck className="h-3 w-3" />
                  )}
                  {brand.mode === "company"
                    ? t.footer.modeCompany
                    : t.footer.modePersonal}
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              {locale === "vi" ? brand.taglineVi : brand.taglineEn}
            </p>

            {brand.taxOrLicense && (
              <p className="mt-4 font-mono text-xs text-white/50">
                {brand.taxOrLicense}
              </p>
            )}

            {/* Social Media Links Grid */}
            {socialEntries.length > 0 && (
              <div className="mt-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
                  {t.footer.socialHeading}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialEntries.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-accent hover:bg-accent/15 hover:text-accent"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/75">
              {brand.contactPerson && (
                <li className="flex items-start gap-3">
                  <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="font-medium text-white">
                    {brand.contactPerson}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="hover:text-accent"
                >
                  {brand.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{brand.contactPhone}</span>
              </li>
              {brand.whatsappOrZalo && (
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>WhatsApp / Zalo: {brand.whatsappOrZalo}</span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {locale === "vi"
                    ? brand.contactAddressVi
                    : brand.contactAddressEn}
                </span>
              </li>
            </ul>
          </div>

          {/* Navigation & Admin Shortcut */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-5 space-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
              {config.sections.featured && (
                <li>
                  <a href="/#featured" className="hover:text-accent">
                    {t.nav.featured}
                  </a>
                </li>
              )}
              {config.sections.about && (
                <li>
                  <a href="/#about" className="hover:text-accent">
                    {t.nav.about}
                  </a>
                </li>
              )}
              {config.sections.collections && (
                <li>
                  <a href="/collections" className="hover:text-accent">
                    {t.nav.collections}
                  </a>
                </li>
              )}
              {config.sections.logistics && (
                <li>
                  <a href="/#logistics" className="hover:text-accent">
                    {t.nav.logistics}
                  </a>
                </li>
              )}
              <li className="pt-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>{t.nav.admin} (/admin)</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}{" "}
            <strong className="text-white/85">{brand.name}</strong>.
          </p>
          <p>International B2B Agricultural Export & Supply Chain</p>
        </div>
      </div>
    </footer>
  );
}
