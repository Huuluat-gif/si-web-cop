"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { MARKET_NEWS } from "@/data/defaults";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

export function MarketNews() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  if (!config.sections.news) return null;

  const activeArticle =
    MARKET_NEWS.find((n) => n.id === selectedNewsId) || null;

  return (
    <section
      id="news"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-b border-[var(--border-hairline)] pb-8"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {t.news.eyebrow}
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            {t.news.title}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {MARKET_NEWS.map((item, idx) => (
            <motion.article
              key={item.id}
              onClick={() => setSelectedNewsId(item.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex cursor-pointer flex-col border border-[var(--border-hairline)] bg-bg transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                <img
                  src={item.imageUrl}
                  alt={locale === "vi" ? item.titleVi : item.titleEn}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 border border-white/25 bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {locale === "vi" ? item.tagVi : item.tagEn}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-data">
                  <span>{item.date}</span>
                  <span>•</span>
                  <span>{item.readTime}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  {locale === "vi" ? item.titleVi : item.titleEn}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {locale === "vi" ? item.summaryVi : item.summaryEn}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary transition-colors group-hover:text-accent">
                  <span>{t.news.readMore}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Market Report Deep-Dive Reader Drawer */}
      <DeepDiveDrawer
        open={activeArticle !== null}
        onClose={() => setSelectedNewsId(null)}
        eyebrow={
          activeArticle
            ? locale === "vi"
              ? activeArticle.tagVi
              : activeArticle.tagEn
            : ""
        }
        title={
          activeArticle
            ? locale === "vi"
              ? activeArticle.titleVi
              : activeArticle.titleEn
            : ""
        }
      >
        {activeArticle && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted tabular-data">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                {activeArticle.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {activeArticle.readTime}
              </span>
            </div>

            <div className="aspect-[16/9] overflow-hidden border border-[var(--border-hairline)]">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.titleVi}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {(locale === "vi"
                ? activeArticle.bodyVi
                : activeArticle.bodyEn
              ).map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-[1.85] text-ink/90 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedNewsId(null);
                  setCartOpen(true);
                }}
                className="btn-shimmer inline-flex w-full items-center justify-center gap-2 bg-accent py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                style={{ color: "var(--accent-fg)" }}
              >
                <FileText className="h-4 w-4" />
                <span>
                  {locale === "vi"
                    ? "Nhận báo giá cập nhật theo thị trường hiện tại"
                    : "Request Live Market Quote"}
                </span>
              </button>
            </div>
          </div>
        )}
      </DeepDiveDrawer>
    </section>
  );
}
