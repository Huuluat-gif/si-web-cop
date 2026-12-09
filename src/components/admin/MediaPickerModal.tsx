"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  X,
  Upload,
  Check,
  Image as ImageIcon,
  RefreshCw,
  HardDrive,
} from "lucide-react";
import { formatBytes, optimizeAndCropImage } from "@/lib/imageOptimizer";

export interface MediaLibraryItem {
  id: string;
  url: string;
  filename: string;
  folder: string;
  contentType: string;
  sizeBytes: number;
  createdAt: string;
  uploadedBy: string | null;
  inUse: boolean;
}

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  multiple?: boolean;
  folder?: string;
  title?: string;
  onSelect: (urls: string[]) => void;
}

export function MediaPickerModal({
  open,
  onClose,
  multiple = false,
  folder = "products",
  title = "Chọn ảnh từ Kho ảnh Cloud",
  onSelect,
}: MediaPickerModalProps) {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [totalBytes, setTotalBytes] = useState(0);
  const [quotaBytes, setQuotaBytes] = useState(512 * 1024 * 1024);
  const [loading, setLoading] = useState(false);
  const [uploadingText, setUploadingText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [folderFilter, setFolderFilter] = useState<string>("all");

  const loadMedia = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/media?t=${Date.now()}`, {
        cache: "no-store",
        credentials: "same-origin",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        items?: MediaLibraryItem[];
        totalBytes?: number;
        quotaBytes?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Không tải được kho ảnh.");
        return;
      }
      setItems(data.items ?? []);
      setTotalBytes(data.totalBytes ?? 0);
      setQuotaBytes(data.quotaBytes ?? 512 * 1024 * 1024);
    } catch {
      setError("Lỗi kết nối khi mở kho ảnh.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      setSelected([]);
      void loadMedia();
    }
  }, [open, loadMedia]);

  if (!open) return null;

  const toggleSelect = (url: string) => {
    if (!multiple) {
      onSelect([url]);
      onClose();
      return;
    }
    setSelected((prev) =>
      prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
    );
  };

  const handleQuickUpload = async (files: File[]) => {
    if (files.length === 0) return;
    setError(null);
    const uploadedUrls: string[] = [];
    try {
      for (let i = 0; i < files.length; i++) {
        setUploadingText(`Đang tải ảnh ${i + 1}/${files.length}...`);
        const res = await optimizeAndCropImage(files[i], {
          targetWidth: folder === "collections" ? 1200 : 900,
          targetHeight: folder === "collections" ? 675 : 675,
          quality: 0.78,
          folder,
        });
        uploadedUrls.push(res.url);
      }
      await loadMedia();
      if (!multiple && uploadedUrls[0]) {
        onSelect([uploadedUrls[0]]);
        onClose();
      } else if (uploadedUrls.length > 0) {
        setSelected((prev) => Array.from(new Set([...prev, ...uploadedUrls])));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Tải ảnh lên thất bại."
      );
    } finally {
      setUploadingText(null);
    }
  };

  const filtered =
    folderFilter === "all"
      ? items
      : items.filter((item) => item.folder === folderFilter);

  const usedPct = Math.min(100, (totalBytes / Math.max(1, quotaBytes)) * 100);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#141413]/65 backdrop-blur-[1px]"
      />
      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D5CFC4] bg-[#EAE6DF] px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-[#141413] sm:text-[15px]">
              {title}
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[#5E5B54]">
              <HardDrive className="h-3 w-3 text-[#2C4035]" strokeWidth={1.5} />
              <span>
                Đã dùng {formatBytes(totalBytes)} / {formatBytes(quotaBytes)} (
                {usedPct.toFixed(1)}%) • {items.length} ảnh
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1.5 text-[#5E5B54] hover:bg-[#D5CFC4]/60 hover:text-[#141413]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5CFC4] bg-[#F3F1EC] px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "Tất cả" },
              { id: "products", label: "Sản phẩm" },
              { id: "collections", label: "Bộ sưu tập" },
              { id: "homepage", label: "Trang chủ" },
              { id: "brand", label: "Logo" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFolderFilter(tab.id)}
                className={`rounded-sm px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  folderFilter === tab.id
                    ? "bg-[#141413] text-[#FAF9F6]"
                    : "border border-[#D5CFC4] bg-[#FAF9F6] text-[#5E5B54] hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadMedia()}
              disabled={loading}
              className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-1.5 text-[#5E5B54] hover:text-[#141413] disabled:opacity-50"
              title="Làm mới"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                strokeWidth={1.5}
              />
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#B8432E] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] hover:bg-[#963220]">
              <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{uploadingText ?? "Tải ảnh mới"}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={Boolean(uploadingText)}
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  e.target.value = "";
                  void handleQuickUpload(files);
                }}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {error && (
            <div className="mb-4 rounded-sm border border-[#B8432E]/40 bg-[#B8432E]/10 px-3 py-2 text-xs font-medium text-[#B8432E]">
              {error}
            </div>
          )}

          {loading && items.length === 0 ? (
            <div className="py-16 text-center font-mono text-xs text-[#8A857C]">
              Đang tải kho ảnh Cloud...
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-[#D5CFC4] bg-[#F3F1EC] py-14 text-center">
              <ImageIcon
                className="mb-2 h-8 w-8 text-[#8A857C]/70"
                strokeWidth={1.3}
              />
              <p className="text-sm font-medium text-[#141413]">
                Chưa có ảnh nào trong mục này
              </p>
              <p className="mt-1 text-xs text-[#5E5B54]">
                Bấm nút &ldquo;Tải ảnh mới&rdquo; ở trên để tải 1 hoặc nhiều ảnh
                từ máy lên kho dùng chung.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const isSelected = selected.includes(item.url);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleSelect(item.url)}
                    className={`group relative overflow-hidden rounded-sm border text-left transition-all ${
                      isSelected
                        ? "border-[#B8432E] ring-2 ring-[#B8432E]/35"
                        : "border-[#D5CFC4] hover:border-[#141413]"
                    } bg-[#FFFFFF]`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EC]">
                      <img
                        src={item.url}
                        alt={item.filename}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    {isSelected && (
                      <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#B8432E] text-white shadow">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    )}
                    <div className="border-t border-[#EAE6DF] px-2 py-1.5">
                      <p className="truncate text-[11px] font-medium text-[#141413]">
                        {item.filename}
                      </p>
                      <p className="font-mono text-[10px] text-[#8A857C]">
                        {formatBytes(item.sizeBytes)} •{" "}
                        {item.inUse ? "Đang dùng" : "Chưa gắn"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#D5CFC4] bg-[#EAE6DF] px-4 py-3 sm:px-6">
          <p className="text-xs text-[#5E5B54]">
            {multiple
              ? `Đã chọn ${selected.length} ảnh`
              : "Chạm vào 1 ảnh để chọn ngay"}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-[#5E5B54] hover:text-[#141413]"
            >
              Đóng
            </button>
            {multiple && (
              <button
                type="button"
                disabled={selected.length === 0}
                onClick={() => {
                  onSelect(selected);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#B8432E] px-4 py-1.5 text-xs font-medium text-[#FAF9F6] hover:bg-[#963220] disabled:opacity-50"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Thêm {selected.length} ảnh đã chọn</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
