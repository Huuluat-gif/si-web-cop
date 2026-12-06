"use client";

import React, { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          containerId: string
        ) => void;
      };
    };
  }
}

const LANGUAGES = [
  { code: "en", label: "English", short: "EN" },
  { code: "vi", label: "Tiếng Việt", short: "VI" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "es", label: "Español", short: "ES" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "ko", label: "한국어", short: "KO" },
  { code: "zh-CN", label: "中文 (简体)", short: "ZH" },
  { code: "ar", label: "العربية", short: "AR" },
  { code: "nl", label: "Nederlands", short: "NL" },
  { code: "it", label: "Italiano", short: "IT" },
  { code: "ru", label: "Русский", short: "RU" },
];

function getCookieLang(): string {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return "en";
  const parts = decodeURIComponent(match[1]).split("/");
  return parts[2] || "en";
}

function setGoogTransCookie(langCode: string) {
  const value = langCode === "en" ? "" : `/en/${langCode}`;
  const expires =
    langCode === "en"
      ? "Thu, 01 Jan 1970 00:00:00 GMT"
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString();

  document.cookie = `googtrans=${value}; expires=${expires}; path=/`;
  const host = window.location.hostname;
  if (host && host !== "localhost") {
    document.cookie = `googtrans=${value}; expires=${expires}; path=/; domain=.${host.replace(/^www\./, "")}`;
  }
}

export function GoogleTranslatePicker() {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentLang(getCookieLang());

    if (typeof window === "undefined") return;
    if (!document.getElementById("google-translate-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: LANGUAGES.map((l) => l.code).join(","),
              autoDisplay: false,
            },
            "google_translate_element"
          );
        }
      };

      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const handleSelectLanguage = (code: string) => {
    setCurrentLang(code);
    setOpen(false);
    setGoogTransCookie(code);

    const selectEl = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (selectEl) {
      selectEl.value = code;
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
      // If returning to English, reload cleanly to restore crisp original English DOM
      if (code === "en") {
        window.location.reload();
      }
    } else {
      window.location.reload();
    }
  };

  const activeObj =
    LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div ref={containerRef} className="notranslate relative">
      {/* Hidden official Google Translate mount point */}
      <div
        id="google_translate_element"
        className="pointer-events-none fixed -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Translate website"
        className="flex h-11 items-center gap-1.5 rounded-lg border border-[#E5E2DA] bg-white px-2.5 font-sans text-xs font-semibold text-[#1B2420] transition-colors hover:border-[#1F4334]/40 hover:text-[#1F4334] active:scale-[0.97] sm:h-9 sm:px-3"
      >
        <Globe className="h-3.5 w-3.5 text-[#1F4334]" strokeWidth={1.6} />
        <span>{activeObj.short}</span>
        <ChevronDown
          className={`h-3 w-3 text-[#808C86] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-[70] mt-2 w-48 overflow-hidden rounded-xl border border-[#E5E2DA] bg-white py-1.5 shadow-lg">
          <div className="border-b border-[#EFECE5] px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#808C86]">
            Google Translate
          </div>
          <div className="max-h-72 overflow-y-auto py-1">
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left font-sans text-xs transition-colors ${
                    isSelected
                      ? "bg-[#1F4334]/8 font-semibold text-[#1F4334]"
                      : "text-[#1B2420] hover:bg-[#F8F7F3]"
                  }`}
                >
                  <span>{lang.label}</span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-[#808C86]">
                    {lang.short}
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 text-[#1F4334]"
                        strokeWidth={2}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
