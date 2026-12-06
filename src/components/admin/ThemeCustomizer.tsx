"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Palette,
  Sparkles,
  Building2,
  User,
  Eye,
  RotateCcw,
  Check,
  Image as ImageIcon,
  Share2,
  FileText,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { THEME_PRESETS } from "@/data/defaults";
import { ThemePresetId } from "@/types/site";

const HERO_IMAGE_PRESETS = [
  { label: "Nông trại Cao nguyên", url: "/images/hero-agri.jpg" },
  { label: "Cà phê Xuất khẩu", url: "/images/prod-coffee.jpg" },
  { label: "Quế hồi & Gia vị", url: "/images/prod-cinnamon.jpg" },
];

export function ThemeCustomizer() {
  const {
    config,
    updateTheme,
    applyThemePreset,
    updateBrand,
    updateSocials,
    updateAbout,
    updateSections,
    resetAllConfig,
  } = useSiteConfig();
  const [savedToast, setSavedToast] = useState(false);

  const flashSaved = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1600);
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Khôi phục toàn bộ màu sắc, thông tin SI IMPORT & EXPORT, bộ sưu tập và sản phẩm về mặc định?"
      )
    ) {
      resetAllConfig();
      flashSaved();
    }
  };

  const updateStatField = (
    idx: number,
    field: "value" | "suffix" | "labelVi" | "labelEn",
    raw: string
  ) => {
    const nextStats = config.about.stats.map((st, i) => {
      if (i !== idx) return st;
      if (field === "value") {
        const parsed = parseFloat(raw);
        return { ...st, value: Number.isNaN(parsed) ? 0 : parsed };
      }
      return { ...st, [field]: raw };
    });
    updateAbout({ stats: nextStats });
    flashSaved();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Left Editor Column */}
      <div className="space-y-6 xl:col-span-8">
        {/* 1. Theme Presets & Color Pickers */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Màu sắc & Bộ giao diện (Theme Presets)
                </h2>
                <p className="text-xs text-slate-500">
                  Cập nhật tức thì vào CSS Variables trên toàn trang web.
                </p>
              </div>
            </div>
            {savedToast && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Check className="h-3.5 w-3.5" /> Đã lưu tự động
              </span>
            )}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {(
              Object.keys(THEME_PRESETS) as Exclude<ThemePresetId, "custom">[]
            ).map((presetKey) => {
              const preset = THEME_PRESETS[presetKey];
              const isSelected = config.theme.presetId === presetKey;
              return (
                <motion.button
                  key={presetKey}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    applyThemePreset(presetKey);
                    flashSaved();
                  }}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-600/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-5 w-5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: preset.theme.primaryColor }}
                      />
                      <span
                        className="h-5 w-5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: preset.theme.accentColor }}
                      />
                      <span
                        className="h-5 w-5 rounded-full ring-1 ring-black/10"
                        style={{
                          backgroundColor: preset.theme.backgroundColor,
                        }}
                      />
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-emerald-700" />
                    )}
                  </div>
                  <p className="mt-2.5 text-sm font-bold text-slate-900">
                    {preset.labelEn}
                  </p>
                  <p className="text-[11px] text-slate-500">{preset.labelVi}</p>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
            {[
              {
                label: "Primary Color",
                key: "primaryColor" as const,
                value: config.theme.primaryColor,
              },
              {
                label: "Accent Color",
                key: "accentColor" as const,
                value: config.theme.accentColor,
              },
              {
                label: "Background Color",
                key: "backgroundColor" as const,
                value: config.theme.backgroundColor,
              },
            ].map((picker) => (
              <div
                key={picker.key}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <label className="block text-xs font-semibold text-slate-700">
                  {picker.label}
                </label>
                <div className="mt-2 flex items-center gap-2.5">
                  <input
                    type="color"
                    value={picker.value}
                    onChange={(e) => {
                      updateTheme({ [picker.key]: e.target.value });
                      flashSaved();
                    }}
                    className="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5"
                  />
                  <input
                    type="text"
                    value={picker.value}
                    onChange={(e) => {
                      updateTheme({ [picker.key]: e.target.value });
                      flashSaved();
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs uppercase text-slate-800 focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Brand, Hero & Contact Identity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Thông tin Công ty & Hero Banner
              </h2>
              <p className="text-xs text-slate-500">
                Tùy chỉnh tên doanh nghiệp, khẩu hiệu, ảnh nền Hero và thông tin
                liên hệ.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  updateBrand({ mode: "company" });
                  flashSaved();
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  config.brand.mode === "company"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Company</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  updateBrand({ mode: "personal" });
                  flashSaved();
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  config.brand.mode === "personal"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Personal</span>
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {/* Company Logo Upload + URL */}
            <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Logo Công ty (Tải trực tiếp từ máy tính hoặc dán URL ảnh PNG/SVG)
              </label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-2">
                  {config.brand.logoUrl ? (
                    <img
                      src={config.brand.logoUrl}
                      alt="Company Logo"
                      className="max-h-12 max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-[11px] font-medium text-slate-400">
                      Chưa tải logo
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700">
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>Tải ảnh Logo từ máy tính</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/svg+xml,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (file.size > 1.5 * 1024 * 1024) {
                            window.alert("Vui lòng chọn ảnh logo dưới 1.5MB.");
                            return;
                          }
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === "string") {
                              updateBrand({ logoUrl: reader.result });
                              flashSaved();
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                    </label>
                    {config.brand.logoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          updateBrand({ logoUrl: "" });
                          flashSaved();
                        }}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                      >
                        Xóa Logo
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={
                      config.brand.logoUrl.startsWith("data:")
                        ? ""
                        : config.brand.logoUrl
                    }
                    onChange={(e) => {
                      updateBrand({ logoUrl: e.target.value });
                      flashSaved();
                    }}
                    placeholder="Hoặc dán đường dẫn ảnh Logo (https://...)"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tên đầy đủ Công ty
              </label>
              <input
                type="text"
                value={config.brand.name}
                onChange={(e) => {
                  updateBrand({ name: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tên viết gọn trên Header
              </label>
              <input
                type="text"
                value={config.brand.shortName}
                onChange={(e) => {
                  updateBrand({ shortName: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tiêu đề Hero (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.brand.heroHeadlineVi}
                onChange={(e) => {
                  updateBrand({ heroHeadlineVi: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Hero Headline (English)
              </label>
              <input
                type="text"
                value={config.brand.heroHeadlineEn}
                onChange={(e) => {
                  updateBrand({ heroHeadlineEn: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                <span>Hero Image URL</span>
              </label>
              <input
                type="text"
                value={config.brand.heroImageUrl}
                onChange={(e) => {
                  updateBrand({ heroImageUrl: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {HERO_IMAGE_PRESETS.map((img) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => {
                      updateBrand({ heroImageUrl: img.url });
                      flashSaved();
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-emerald-500 hover:text-emerald-700"
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Email xuất khẩu
              </label>
              <input
                type="email"
                value={config.brand.contactEmail}
                onChange={(e) => {
                  updateBrand({ contactEmail: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Hotline
              </label>
              <input
                type="text"
                value={config.brand.contactPhone}
                onChange={(e) => {
                  updateBrand({ contactPhone: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Địa chỉ trụ sở (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.brand.contactAddressVi}
                onChange={(e) => {
                  updateBrand({ contactAddressVi: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 3. About Us & Animated Rolling Stats Editor */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Phần Giới thiệu Công ty & Chỉ số Chạy số
              </h2>
              <p className="text-xs text-slate-500">
                Chỉnh sửa bài giới thiệu doanh nghiệp, sứ mệnh và 4 con số thống
                kê nổi bật.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tiêu đề Giới thiệu (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.about.titleVi}
                onChange={(e) => {
                  updateAbout({ titleVi: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Nội dung Giới thiệu Công ty
              </label>
              <textarea
                rows={3}
                value={config.about.bodyVi}
                onChange={(e) => {
                  updateAbout({ bodyVi: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Trích dẫn Sứ mệnh (Mission)
              </label>
              <input
                type="text"
                value={config.about.missionVi}
                onChange={(e) => {
                  updateAbout({ missionVi: e.target.value });
                  flashSaved();
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            {/* 4 Editable Rolling Numbers */}
            <div className="border-t border-slate-100 pt-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                4 Con số Chạy số (Animated Stats)
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {config.about.stats.map((st, idx) => (
                  <div
                    key={st.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        step="any"
                        value={st.value}
                        onChange={(e) =>
                          updateStatField(idx, "value", e.target.value)
                        }
                        className="col-span-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-900"
                        placeholder="Số"
                      />
                      <input
                        type="text"
                        value={st.suffix}
                        onChange={(e) =>
                          updateStatField(idx, "suffix", e.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 font-mono text-xs text-slate-700"
                        placeholder="+ / %"
                      />
                    </div>
                    <input
                      type="text"
                      value={st.labelVi}
                      onChange={(e) =>
                        updateStatField(idx, "labelVi", e.target.value)
                      }
                      className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                      placeholder="Nhãn tiếng Việt"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Social Media & WhatsApp / Zalo Links */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Share2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Liên kết Mạng xã hội, WhatsApp & Zalo
              </h2>
              <p className="text-xs text-slate-500">
                Tự động hiển thị trên Thanh liên hệ nổi (bên phải màn hình) và
                Footer. Để trống nếu muốn ẩn kênh nào đó.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                key: "whatsapp" as const,
                label: "WhatsApp Link",
                placeholder: "https://wa.me/84909886248",
              },
              {
                key: "zalo" as const,
                label: "Zalo Link",
                placeholder: "https://zalo.me/84909886248",
              },
              {
                key: "facebook" as const,
                label: "Facebook Fanpage",
                placeholder: "https://facebook.com/...",
              },
              {
                key: "linkedin" as const,
                label: "LinkedIn Company",
                placeholder: "https://linkedin.com/company/...",
              },
              {
                key: "instagram" as const,
                label: "Instagram",
                placeholder: "https://instagram.com/...",
              },
              {
                key: "youtube" as const,
                label: "YouTube Channel",
                placeholder: "https://youtube.com/...",
              },
              {
                key: "tiktok" as const,
                label: "TikTok",
                placeholder: "https://tiktok.com/@...",
              },
            ].map((item) => (
              <div key={item.key}>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {item.label}
                </label>
                <input
                  type="url"
                  value={config.brand.socials[item.key]}
                  onChange={(e) => {
                    updateSocials({ [item.key]: e.target.value });
                    flashSaved();
                  }}
                  placeholder={item.placeholder}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 5. Section Visibility Toggles */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Bật / Tắt các Khối trên Trang chủ
              </h2>
              <p className="text-xs text-slate-500">
                Ẩn hoặc hiện từng khu vực nội dung theo nhu cầu.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Khôi phục mặc định</span>
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {[
              { key: "featured" as const, title: "Sản phẩm Nổi bật (Đầu trang)" },
              {
                key: "about" as const,
                title: "Giới thiệu Công ty & Hiệu ứng Chạy số",
              },
              { key: "collections" as const, title: "Bộ Sưu Tập Nông Sản" },
              { key: "logistics" as const, title: "Chuỗi cung ứng Farm-to-Port" },
              { key: "certifications" as const, title: "Chứng nhận Quốc tế" },
              { key: "news" as const, title: "Bản tin Thị trường" },
            ].map((sec) => {
              const enabled = config.sections[sec.key];
              return (
                <div
                  key={sec.key}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {sec.title}
                  </p>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => {
                      updateSections({ [sec.key]: !enabled });
                      flashSaved();
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      enabled ? "bg-emerald-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                        enabled ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Live Instant Preview Card */}
      <div className="xl:col-span-4">
        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Eye className="h-4 w-4 text-emerald-600" />
              <span>Live Storefront Preview</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              <Sparkles className="h-3 w-3" /> Instant
            </span>
          </div>

          <div
            className="mt-4 overflow-hidden border border-slate-200 shadow-inner transition-colors"
            style={{
              backgroundColor: config.theme.backgroundColor,
              color: config.theme.textColor,
            }}
          >
            <div
              className="flex items-center justify-between px-3.5 py-2.5"
              style={{
                backgroundColor: config.theme.cardColor,
                borderBottom: "1px solid rgba(128,128,128,0.15)",
              }}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {config.brand.shortName}
              </span>
              <span
                className="px-2 py-0.5 text-[9px] font-bold uppercase"
                style={{
                  backgroundColor: config.theme.accentColor,
                  color: "var(--accent-fg)",
                }}
              >
                RFQ
              </span>
            </div>

            <div className="relative h-36 overflow-hidden">
              <img
                src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
                alt="Hero preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/45 to-black/20 p-4 text-white">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  {config.brand.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug">
                  {config.brand.heroHeadlineVi}
                </p>
              </div>
            </div>

            <div className="space-y-2 p-3.5">
              <div
                className="border border-black/10 p-2.5"
                style={{ backgroundColor: config.theme.cardColor }}
              >
                <p className="text-[10px] font-bold uppercase opacity-60">
                  Bộ sưu tập & Sản phẩm
                </p>
                <p className="mt-0.5 text-xs font-semibold">
                  {config.collections.length} bộ sưu tập •{" "}
                  {config.products.length} sản phẩm
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
