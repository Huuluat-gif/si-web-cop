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
  Upload,
  X,
  Trash2,
  Plus,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { THEME_PRESETS, MARKET_NEWS } from "@/data/defaults";
import { ThemePresetId } from "@/types/site";
import { optimizeAndCropImage } from "@/lib/imageOptimizer";

const HERO_IMAGE_PRESETS = [
  { label: "Nông trại Cao nguyên", url: "/images/hero-agri.jpg" },
  { label: "Cà phê Xuất khẩu", url: "/images/prod-coffee.jpg" },
  { label: "Quế hồi & Gia vị", url: "/images/prod-cinnamon.jpg" },
];

const INPUT_CLASS =
  "w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none";

export function ThemeCustomizer() {
  const {
    config,
    updateTheme,
    applyThemePreset,
    updateBrand,
    updateSocials,
    updateAbout,
    updateSections,
    updateLogisticsImage,
    updateNewsImage,
    resetAllConfig,
  } = useSiteConfig();
  const [savedToast, setSavedToast] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [newSocialLabel, setNewSocialLabel] = useState("");
  const [newSocialUrl, setNewSocialUrl] = useState("");

  const handleUploadHomepageImage = async (
    slotKey: string,
    file: File | undefined,
    ratio: "16:9" | "4:3" | "3:2",
    onSuccess: (dataUrl: string) => void
  ) => {
    if (!file) return;
    setUploadingSlot(slotKey);
    const dims =
      ratio === "16:9"
        ? { targetWidth: 1280, targetHeight: 720 }
        : ratio === "3:2"
        ? { targetWidth: 1080, targetHeight: 720 }
        : { targetWidth: 1000, targetHeight: 750 };
    try {
      const result = await optimizeAndCropImage(file, {
        ...dims,
        quality: 0.8,
        folder: "homepage",
      });
      onSuccess(result.url);
      flashSaved();
    } catch (err) {
      window.alert(
        err instanceof Error
          ? err.message
          : "Không thể tải ảnh lên máy chủ. Vui lòng thử file JPG/PNG/WebP."
      );
    } finally {
      setUploadingSlot(null);
    }
  };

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
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5CFC4] pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] text-[#141413]">
                <Palette className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                  Màu sắc & Bộ giao diện (Theme Presets)
                </h2>
                <p className="text-xs text-[#5E5B54]">
                  Cập nhật tức thì vào CSS Variables trên toàn trang web.
                </p>
              </div>
            </div>
            {savedToast && (
              <span className="inline-flex items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#2C4035]">
                <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> Đã lưu tự động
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
                  className={`flex flex-col items-start rounded-sm border p-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#B8432E] bg-[#F3F1EC]"
                      : "border-[#D5CFC4] bg-[#FAF9F6] hover:border-[#141413]/40 hover:bg-[#F3F1EC]/60"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-4 w-4 rounded-sm border border-[#141413]/15"
                        style={{ backgroundColor: preset.theme.primaryColor }}
                      />
                      <span
                        className="h-4 w-4 rounded-sm border border-[#141413]/15"
                        style={{ backgroundColor: preset.theme.accentColor }}
                      />
                      <span
                        className="h-4 w-4 rounded-sm border border-[#141413]/15"
                        style={{
                          backgroundColor: preset.theme.backgroundColor,
                        }}
                      />
                    </div>
                    {isSelected && (
                      <Check
                        className="h-4 w-4 text-[#B8432E]"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[#141413]">
                    {preset.labelEn}
                  </p>
                  <p className="text-[11px] text-[#5E5B54]">{preset.labelVi}</p>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 border-t border-[#D5CFC4] pt-5 sm:grid-cols-3">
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
                className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
              >
                <label className="block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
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
                    className="h-9 w-11 cursor-pointer rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-0.5"
                  />
                  <input
                    type="text"
                    value={picker.value}
                    onChange={(e) => {
                      updateTheme({ [picker.key]: e.target.value });
                      flashSaved();
                    }}
                    className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 font-mono text-xs uppercase text-[#141413] tabular-nums focus:border-[#B8432E] focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Brand, Hero & Contact Identity */}
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5CFC4] pb-4">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                Thông tin Công ty & Hero Banner
              </h2>
              <p className="text-xs text-[#5E5B54]">
                Tùy chỉnh tên doanh nghiệp, khẩu hiệu, ảnh nền Hero và thông tin
                liên hệ.
              </p>
            </div>

            <div className="inline-flex rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] p-0.5">
              <button
                type="button"
                onClick={() => {
                  updateBrand({ mode: "company" });
                  flashSaved();
                }}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  config.brand.mode === "company"
                    ? "bg-[#141413] text-[#FAF9F6]"
                    : "text-[#5E5B54] hover:text-[#141413]"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Company</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  updateBrand({ mode: "personal" });
                  flashSaved();
                }}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  config.brand.mode === "personal"
                    ? "bg-[#141413] text-[#FAF9F6]"
                    : "text-[#5E5B54] hover:text-[#141413]"
                }`}
              >
                <User className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Personal</span>
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {/* Company Logo Upload + URL */}
            <div className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-4 sm:col-span-2">
              <label className="mb-2.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                Logo Công ty (Tải từ máy tính hoặc dán URL ảnh PNG/SVG)
              </label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-40 shrink-0 items-center justify-center rounded-sm border border-dashed border-[#D5CFC4] bg-[#FAF9F6] p-2">
                  {config.brand.logoUrl ? (
                    <img
                      src={config.brand.logoUrl}
                      alt="Company Logo"
                      className="max-h-12 max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-mono text-[11px] text-[#8A857C]">
                      Chưa tải logo
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#B8432E] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97]">
                      <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>
                        {uploadingSlot === "logo"
                          ? "Đang tải logo lên Cloud..."
                          : "Tải ảnh Logo từ máy"}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/svg+xml,image/webp"
                        disabled={uploadingSlot === "logo"}
                        className="sr-only"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          if (!file) return;
                          setUploadingSlot("logo");
                          try {
                            const result = await optimizeAndCropImage(file, {
                              targetWidth: 640,
                              targetHeight: 640,
                              preserveTransparency: true,
                              folder: "brand",
                            });
                            updateBrand({ logoUrl: result.url });
                            flashSaved();
                          } catch (err) {
                            window.alert(
                              err instanceof Error
                                ? err.message
                                : "Không thể tải logo lên máy chủ."
                            );
                          } finally {
                            setUploadingSlot(null);
                          }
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
                        className="rounded-sm border border-[#B8432E]/30 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#B8432E] transition-colors hover:bg-[#B8432E]/10"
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
                    className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Tên đầy đủ Công ty
              </label>
              <input
                type="text"
                value={config.brand.name}
                onChange={(e) => {
                  updateBrand({ name: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Tên viết gọn trên Header
              </label>
              <input
                type="text"
                value={config.brand.shortName}
                onChange={(e) => {
                  updateBrand({ shortName: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Tiêu đề Hero (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.brand.heroHeadlineVi}
                onChange={(e) => {
                  updateBrand({ heroHeadlineVi: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Hero Headline (English)
              </label>
              <input
                type="text"
                value={config.brand.heroHeadlineEn}
                onChange={(e) => {
                  updateBrand({ heroHeadlineEn: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#5E5B54]">
                <ImageIcon className="h-3.5 w-3.5 text-[#8A857C]" strokeWidth={1.5} />
                <span>Hero Image URL</span>
              </label>
              <input
                type="text"
                value={config.brand.heroImageUrl}
                onChange={(e) => {
                  updateBrand({ heroImageUrl: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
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
                    className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E] hover:text-[#141413]"
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Email xuất khẩu
              </label>
              <input
                type="email"
                value={config.brand.contactEmail}
                onChange={(e) => {
                  updateBrand({ contactEmail: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Hotline
              </label>
              <input
                type="text"
                value={config.brand.contactPhone}
                onChange={(e) => {
                  updateBrand({ contactPhone: e.target.value });
                  flashSaved();
                }}
                className={`${INPUT_CLASS} font-mono tabular-nums`}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Địa chỉ trụ sở (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.brand.contactAddressVi}
                onChange={(e) => {
                  updateBrand({ contactAddressVi: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* 3. About Us & Animated Rolling Stats Editor */}
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex items-center gap-3 border-b border-[#D5CFC4] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] text-[#141413]">
              <FileText className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                Phần Giới thiệu Công ty & Chỉ số Chạy số
              </h2>
              <p className="text-xs text-[#5E5B54]">
                Chỉnh sửa bài giới thiệu doanh nghiệp, sứ mệnh và 4 con số thống
                kê nổi bật.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Tiêu đề Giới thiệu (Tiếng Việt)
              </label>
              <input
                type="text"
                value={config.about.titleVi}
                onChange={(e) => {
                  updateAbout({ titleVi: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Nội dung Giới thiệu Công ty
              </label>
              <textarea
                rows={3}
                value={config.about.bodyVi}
                onChange={(e) => {
                  updateAbout({ bodyVi: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                Trích dẫn Sứ mệnh (Mission)
              </label>
              <input
                type="text"
                value={config.about.missionVi}
                onChange={(e) => {
                  updateAbout({ missionVi: e.target.value });
                  flashSaved();
                }}
                className={INPUT_CLASS}
              />
            </div>

            {/* 4 Editable Rolling Numbers */}
            <div className="border-t border-[#D5CFC4] pt-4">
              <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                4 Con số Chạy số (Animated Stats)
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {config.about.stats.map((st, idx) => (
                  <div
                    key={st.id}
                    className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        step="any"
                        value={st.value}
                        onChange={(e) =>
                          updateStatField(idx, "value", e.target.value)
                        }
                        className="col-span-2 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 font-mono text-xs font-medium text-[#141413] tabular-nums focus:border-[#B8432E] focus:outline-none"
                        placeholder="Số"
                      />
                      <input
                        type="text"
                        value={st.suffix}
                        onChange={(e) =>
                          updateStatField(idx, "suffix", e.target.value)
                        }
                        className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1.5 font-mono text-xs text-[#5E5B54] focus:border-[#B8432E] focus:outline-none"
                        placeholder="+ / %"
                      />
                    </div>
                    <input
                      type="text"
                      value={st.labelVi}
                      onChange={(e) =>
                        updateStatField(idx, "labelVi", e.target.value)
                      }
                      className="mt-2 w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#141413] focus:border-[#B8432E] focus:outline-none"
                      placeholder="Nhãn tiếng Việt"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Social Media & WhatsApp / Zalo Links (With Trash Delete & Add Anytime) */}
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex items-center gap-3 border-b border-[#D5CFC4] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] text-[#141413]">
              <Share2 className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                Liên kết Mạng xã hội, WhatsApp &amp; Zalo
              </h2>
              <p className="text-xs text-[#5E5B54]">
                Bấm biểu tượng thùng rác để xóa ẩn kênh ngay lập tức, hoặc thêm
                lại / thêm kênh mới bất cứ lúc nào.
              </p>
            </div>
          </div>

          {(() => {
            const builtinSocials = [
              {
                key: "whatsapp" as const,
                label: "WhatsApp",
                placeholder: "https://wa.me/84379111224",
                defaultUrl: "https://wa.me/84379111224",
              },
              {
                key: "zalo" as const,
                label: "Zalo",
                placeholder: "https://zalo.me/84379111224",
                defaultUrl: "https://zalo.me/84379111224",
              },
              {
                key: "facebook" as const,
                label: "Facebook",
                placeholder: "https://facebook.com/...",
                defaultUrl: "https://facebook.com",
              },
              {
                key: "linkedin" as const,
                label: "LinkedIn",
                placeholder: "https://linkedin.com/company/...",
                defaultUrl: "https://linkedin.com",
              },
              {
                key: "instagram" as const,
                label: "Instagram",
                placeholder: "https://instagram.com/...",
                defaultUrl: "https://instagram.com",
              },
              {
                key: "youtube" as const,
                label: "YouTube",
                placeholder: "https://youtube.com/...",
                defaultUrl: "https://youtube.com",
              },
              {
                key: "tiktok" as const,
                label: "TikTok",
                placeholder: "https://tiktok.com/@...",
                defaultUrl: "https://tiktok.com",
              },
            ];

            const activeBuiltins = builtinSocials.filter(
              (item) => (config.brand.socials[item.key] || "").trim().length > 0
            );
            const removedBuiltins = builtinSocials.filter(
              (item) => (config.brand.socials[item.key] || "").trim().length === 0
            );
            const customList = config.brand.customSocials ?? [];

            const handleAddCustomSocial = () => {
              const label = newSocialLabel.trim();
              const url = newSocialUrl.trim();
              if (!label || !url) return;
              const next = [
                ...customList,
                {
                  id: `soc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
                  label,
                  url,
                },
              ];
              updateBrand({ customSocials: next });
              setNewSocialLabel("");
              setNewSocialUrl("");
              flashSaved();
            };

            const handleDeleteCustomSocial = (id: string) => {
              updateBrand({
                customSocials: customList.filter((s) => s.id !== id),
              });
              flashSaved();
            };

            const handleUpdateCustomSocial = (id: string, url: string) => {
              updateBrand({
                customSocials: customList.map((s) =>
                  s.id === id ? { ...s, url } : s
                ),
              });
              flashSaved();
            };

            return (
              <div className="mt-5 space-y-5">
                {/* Active Social Channels */}
                {activeBuiltins.length === 0 && customList.length === 0 ? (
                  <p className="rounded-sm border border-dashed border-[#D5CFC4] bg-[#F3F1EC] p-4 text-center text-xs text-[#5E5B54]">
                    Chưa có kênh mạng xã hội nào đang bật. Chọn thêm nhanh bên
                    dưới hoặc tạo kênh mới.
                  </p>
                ) : (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {activeBuiltins.map((item) => (
                      <div
                        key={item.key}
                        className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <label className="text-xs font-semibold text-[#141413]">
                            {item.label}
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              updateSocials({ [item.key]: "" });
                              flashSaved();
                            }}
                            title={`Xóa ${item.label}`}
                            className="inline-flex items-center gap-1 rounded-sm border border-transparent px-1.5 py-1 text-[11px] font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E]/30 hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Xóa</span>
                          </button>
                        </div>
                        <input
                          type="url"
                          value={config.brand.socials[item.key]}
                          onChange={(e) => {
                            updateSocials({ [item.key]: e.target.value });
                            flashSaved();
                          }}
                          placeholder={item.placeholder}
                          className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] focus:border-[#B8432E] focus:outline-none"
                        />
                      </div>
                    ))}

                    {customList.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <label className="text-xs font-semibold text-[#141413]">
                            {item.label}
                          </label>
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomSocial(item.id)}
                            title={`Xóa ${item.label}`}
                            className="inline-flex items-center gap-1 rounded-sm border border-transparent px-1.5 py-1 text-[11px] font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E]/30 hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Xóa</span>
                          </button>
                        </div>
                        <input
                          type="url"
                          value={item.url}
                          onChange={(e) =>
                            handleUpdateCustomSocial(item.id, e.target.value)
                          }
                          placeholder="https://..."
                          className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] focus:border-[#B8432E] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Re-Add Removed Built-in Social Channels */}
                {removedBuiltins.length > 0 && (
                  <div className="border-t border-[#D5CFC4] pt-4">
                    <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                      Thêm lại kênh đã xóa (1 chạm):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {removedBuiltins.map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            updateSocials({ [item.key]: item.defaultUrl });
                            flashSaved();
                          }}
                          className="inline-flex items-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add Any Custom Social Channel */}
                <div className="border-t border-[#D5CFC4] pt-4">
                  <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                    Hoặc thêm kênh mạng xã hội khác (WeChat, Telegram, Alibaba...):
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={newSocialLabel}
                      onChange={(e) => setNewSocialLabel(e.target.value)}
                      placeholder="Tên kênh (VD: WeChat)"
                      className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-2 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none sm:w-40"
                    />
                    <input
                      type="url"
                      value={newSocialUrl}
                      onChange={(e) => setNewSocialUrl(e.target.value)}
                      placeholder="Đường dẫn URL (https://...)"
                      className="flex-1 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-2 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSocial}
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#141413] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#B8432E] active:scale-[0.97]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Thêm kênh</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* 5. Homepage Media Manager (Hero, About, Logistics 5 Steps, Market News 3 Articles) */}
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex items-center gap-3 border-b border-[#D5CFC4] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] text-[#141413]">
              <ImageIcon className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                Quản lý Toàn bộ Hình ảnh Trang chính
              </h2>
              <p className="text-xs text-[#5E5B54]">
                Chỉnh sửa, tải ảnh từ máy (tự cắt &amp; tối ưu) hoặc thay URL
                cho Hero, Về Chúng Tôi, 5 bước Logistics và 3 bài Market
                Intelligence.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-6">
            {/* Hero Cover Upload */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                1. Ảnh Bìa Trang Chủ (Hero Banner — Tự cắt 16:9)
              </p>
              <div className="flex flex-col gap-3 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3.5 sm:flex-row sm:items-center">
                <div className="relative aspect-[16/9] w-40 shrink-0 overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                  <img
                    src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
                    alt="Hero"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#B8432E] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] hover:bg-[#963220]">
                      <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>
                        {uploadingSlot === "hero"
                          ? "Đang tối ưu..."
                          : "Tải ảnh Hero từ máy"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          handleUploadHomepageImage("hero", file, "16:9", (url) =>
                            updateBrand({ heroImageUrl: url })
                          );
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        updateBrand({ heroImageUrl: "/images/hero-agri.jpg" });
                        flashSaved();
                      }}
                      className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#5E5B54] hover:text-[#141413]"
                    >
                      Ảnh mặc định
                    </button>
                  </div>
                  <input
                    type="text"
                    value={
                      config.brand.heroImageUrl.startsWith("data:")
                        ? ""
                        : config.brand.heroImageUrl
                    }
                    onChange={(e) => {
                      updateBrand({ heroImageUrl: e.target.value });
                      flashSaved();
                    }}
                    placeholder="Hoặc dán URL ảnh bìa Hero..."
                    className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] focus:border-[#B8432E] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* About Us 3 Photos */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                2. Hình ảnh phần Về Chúng Tôi (3 Ảnh — Tự cắt 4:3)
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    slot: "about-main",
                    label: "Ảnh lớn (Chính)",
                    val: config.about.imageUrl || "/images/prod-sacha-inchi.jpg",
                    onUpdate: (url: string) => updateAbout({ imageUrl: url }),
                    fallback: "/images/prod-sacha-inchi.jpg",
                  },
                  {
                    slot: "about-sub1",
                    label: "Ảnh nhỏ trái",
                    val:
                      config.about.secondaryImage1 || "/images/prod-coconut.jpg",
                    onUpdate: (url: string) =>
                      updateAbout({ secondaryImage1: url }),
                    fallback: "/images/prod-coconut.jpg",
                  },
                  {
                    slot: "about-sub2",
                    label: "Ảnh nhỏ phải",
                    val:
                      config.about.secondaryImage2 || "/images/prod-benzoin.jpg",
                    onUpdate: (url: string) =>
                      updateAbout({ secondaryImage2: url }),
                    fallback: "/images/prod-benzoin.jpg",
                  },
                ].map((item) => (
                  <div
                    key={item.slot}
                    className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                  >
                    <p className="mb-2 text-xs font-medium text-[#141413]">
                      {item.label}
                    </p>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                      <img
                        src={item.val}
                        alt={item.label}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          item.onUpdate(item.fallback);
                          flashSaved();
                        }}
                        title="Khôi phục ảnh mặc định"
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-sm bg-[#141413]/80 text-white hover:bg-[#B8432E]"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                    <label className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#141413] px-2.5 py-1.5 text-[11px] font-medium text-[#FAF9F6] hover:bg-[#2A2927]">
                      <Upload className="h-3 w-3" strokeWidth={1.5} />
                      <span>
                        {uploadingSlot === item.slot
                          ? "Đang tối ưu..."
                          : "Đổi ảnh từ máy"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          handleUploadHomepageImage(
                            item.slot,
                            file,
                            "4:3",
                            item.onUpdate
                          );
                        }}
                      />
                    </label>
                    <input
                      type="text"
                      value={item.val.startsWith("data:") ? "" : item.val}
                      onChange={(e) => {
                        item.onUpdate(e.target.value);
                        flashSaved();
                      }}
                      placeholder="Hoặc dán URL..."
                      className="mt-1.5 w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1 text-[11px] text-[#141413] focus:border-[#B8432E] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Supply Chain & Logistics 5 Step Photos */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                3. Supply Chain &amp; Logistics (5 Bước — Tự cắt 3:2)
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  "01 — Thu mua & Truy xuất",
                  "02 — Kiểm định Lab / QC",
                  "03 — Đóng gói & OEM",
                  "04 — Đóng Container Cảng",
                  "05 — Vận tải Biển & Chứng từ",
                ].map((stepLabel, idx) => {
                  const slot = `logistics-${idx}`;
                  const currentUrl =
                    config.logisticsImages?.[idx] ||
                    "/images/logistics-sourcing.jpg";
                  return (
                    <div
                      key={slot}
                      className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                    >
                      <p className="mb-2 truncate text-xs font-medium text-[#141413]">
                        {stepLabel}
                      </p>
                      <div className="aspect-[3/2] overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                        <img
                          src={currentUrl}
                          alt={stepLabel}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <label className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#141413] px-2.5 py-1.5 text-[11px] font-medium text-[#FAF9F6] hover:bg-[#2A2927]">
                        <Upload className="h-3 w-3" strokeWidth={1.5} />
                        <span>
                          {uploadingSlot === slot
                            ? "Đang tối ưu..."
                            : "Thay ảnh từ máy"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = "";
                            handleUploadHomepageImage(slot, file, "3:2", (url) =>
                              updateLogisticsImage(idx, url)
                            );
                          }}
                        />
                      </label>
                      <input
                        type="text"
                        value={
                          currentUrl.startsWith("data:") ? "" : currentUrl
                        }
                        onChange={(e) => {
                          updateLogisticsImage(idx, e.target.value);
                          flashSaved();
                        }}
                        placeholder="Hoặc dán URL..."
                        className="mt-1.5 w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1 text-[11px] text-[#141413] focus:border-[#B8432E] focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Market Intelligence 3 Article Photos */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                4. Market Intelligence / Bản tin Thị trường (3 Bài — Tự cắt 16:9)
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {MARKET_NEWS.map((article, idx) => {
                  const slot = `news-${idx}`;
                  const currentUrl =
                    config.newsImages?.[idx] || article.imageUrl;
                  return (
                    <div
                      key={article.id}
                      className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3"
                    >
                      <p className="mb-2 truncate text-xs font-medium text-[#141413]">
                        Bài {idx + 1}: {article.tagVi}
                      </p>
                      <div className="aspect-[16/9] overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                        <img
                          src={currentUrl}
                          alt={article.tagVi}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <label className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#141413] px-2.5 py-1.5 text-[11px] font-medium text-[#FAF9F6] hover:bg-[#2A2927]">
                        <Upload className="h-3 w-3" strokeWidth={1.5} />
                        <span>
                          {uploadingSlot === slot
                            ? "Đang tối ưu..."
                            : "Thay ảnh từ máy"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = "";
                            handleUploadHomepageImage(
                              slot,
                              file,
                              "16:9",
                              (url) => updateNewsImage(idx, url)
                            );
                          }}
                        />
                      </label>
                      <input
                        type="text"
                        value={
                          currentUrl.startsWith("data:") ? "" : currentUrl
                        }
                        onChange={(e) => {
                          updateNewsImage(idx, e.target.value);
                          flashSaved();
                        }}
                        placeholder="Hoặc dán URL..."
                        className="mt-1.5 w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1 text-[11px] text-[#141413] focus:border-[#B8432E] focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 6. Section Visibility Toggles */}
        <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5CFC4] pb-4">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                Bật / Tắt các Khối trên Trang chủ
              </h2>
              <p className="text-xs text-[#5E5B54]">
                Ẩn hoặc hiện từng khu vực nội dung theo nhu cầu.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E] hover:text-[#B8432E]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Khôi phục mặc định</span>
            </button>
          </div>

          <div className="mt-2 divide-y divide-[#D5CFC4]">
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
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <p className="text-sm font-medium text-[#141413]">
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
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-sm border transition-colors ${
                      enabled
                        ? "border-[#2C4035] bg-[#2C4035]"
                        : "border-[#D5CFC4] bg-[#EAE6DF]"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 translate-y-[3px] rounded-sm bg-[#FAF9F6] transition-transform ${
                        enabled ? "translate-x-[22px]" : "translate-x-[3px]"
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
        <div className="sticky top-20 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5">
          <div className="flex items-center justify-between border-b border-[#D5CFC4] pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#141413]">
              <Eye className="h-4 w-4 text-[#B8432E]" strokeWidth={1.5} />
              <span>Live Storefront Preview</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#2C4035]">
              <Sparkles className="h-3 w-3" strokeWidth={1.5} /> Instant
            </span>
          </div>

          <div
            className="mt-4 overflow-hidden rounded-sm border border-[#D5CFC4] transition-colors"
            style={{
              backgroundColor: config.theme.backgroundColor,
              color: config.theme.textColor,
            }}
          >
            <div
              className="flex items-center justify-between px-3.5 py-2.5"
              style={{
                backgroundColor: config.theme.cardColor,
                borderBottom: "1px solid #D5CFC4",
              }}
            >
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">
                {config.brand.shortName}
              </span>
              <span
                className="rounded-sm px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em]"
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
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#141413]/85 via-[#141413]/45 to-transparent p-4 text-[#FAF9F6]">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#EAE6DF]">
                  {config.brand.name}
                </p>
                <p className="mt-1 line-clamp-2 font-display text-sm font-medium leading-snug">
                  {config.brand.heroHeadlineVi}
                </p>
              </div>
            </div>

            <div className="p-3.5">
              <div
                className="rounded-sm border border-[#D5CFC4] p-2.5"
                style={{ backgroundColor: config.theme.cardColor }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
                  Bộ sưu tập & Sản phẩm
                </p>
                <p className="mt-1 font-mono text-xs font-medium tabular-nums">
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
