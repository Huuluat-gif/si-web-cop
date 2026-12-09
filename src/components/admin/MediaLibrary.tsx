"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Upload,
  Trash2,
  Copy,
  Check,
  RefreshCw,
  HardDrive,
  Sparkles,
  History,
  RotateCcw,
  Download,
  FileUp,
  Image as ImageIcon,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { formatBytes, optimizeAndCropImage } from "@/lib/imageOptimizer";
import { SiteConfig } from "@/types/site";
import { MediaLibraryItem } from "./MediaPickerModal";

interface HistoryEntry {
  id: number;
  productCount: number;
  collectionCount: number;
  createdAt: string;
  createdBy: string | null;
}

export function MediaLibrary() {
  const { config, publishChanges, applyRestoredConfig } = useSiteConfig();
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [totalBytes, setTotalBytes] = useState(0);
  const [quotaBytes, setQuotaBytes] = useState(512 * 1024 * 1024);
  const [orphanCount, setOrphanCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploadingMsg, setUploadingMsg] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [folder, setFolder] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [restoringId, setRestoringId] = useState<number | null>(null);

  const flash = (type: "success" | "error", text: string) => {
    setStatusMsg({ type, text });
    if (type === "success") {
      setTimeout(() => setStatusMsg(null), 4500);
    }
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, hRes] = await Promise.all([
        fetch(`/api/admin/media?t=${Date.now()}`, {
          cache: "no-store",
          credentials: "same-origin",
        }),
        fetch(`/api/admin/history?t=${Date.now()}`, {
          cache: "no-store",
          credentials: "same-origin",
        }),
      ]);
      const mData = (await mRes.json()) as {
        ok?: boolean;
        items?: MediaLibraryItem[];
        totalBytes?: number;
        quotaBytes?: number;
        orphanCount?: number;
        error?: string;
      };
      if (mRes.ok && mData.ok) {
        setItems(mData.items ?? []);
        setTotalBytes(mData.totalBytes ?? 0);
        setQuotaBytes(mData.quotaBytes ?? 512 * 1024 * 1024);
        setOrphanCount(mData.orphanCount ?? 0);
      } else if (mData.error) {
        flash("error", mData.error);
      }

      const hData = (await hRes.json()) as {
        ok?: boolean;
        versions?: HistoryEntry[];
      };
      if (hRes.ok && hData.ok) {
        setHistory(hData.versions ?? []);
      }
    } catch {
      flash("error", "Không thể kết nối kho ảnh đám mây.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleBatchUpload = async (files: File[]) => {
    const valid = files.filter((f) => f.type.startsWith("image/"));
    if (valid.length === 0) return;

    let added = 0;
    let deduped = 0;
    try {
      for (let i = 0; i < valid.length; i++) {
        setUploadingMsg(`Đang nén & tải ảnh ${i + 1}/${valid.length}...`);
        const res = await optimizeAndCropImage(valid[i], {
          targetWidth: 900,
          targetHeight: 675,
          quality: 0.78,
          folder: "products",
        });
        if (res.deduplicated) deduped++;
        else added++;
      }
      await loadAll();
      flash(
        "success",
        `Hoàn tất tải ${valid.length} ảnh lên Cloud (${added} ảnh mới${
          deduped > 0 ? `, ${deduped} ảnh trùng đã tự tối ưu không tốn dung lượng` : ""
        }).`
      );
    } catch (err) {
      flash(
        "error",
        err instanceof Error ? err.message : "Có lỗi khi tải ảnh lên."
      );
    } finally {
      setUploadingMsg(null);
    }
  };

  const handleDeleteOne = async (item: MediaLibraryItem) => {
    const warn = item.inUse
      ? `Ảnh "${item.filename}" hiện ĐANG ĐƯỢC DÙNG trên web. Bạn có chắc muốn xóa?`
      : `Xóa vĩnh viễn ảnh "${item.filename}" khỏi kho lưu trữ?`;
    if (!window.confirm(warn)) return;
    try {
      const res = await fetch(`/api/admin/media?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (res.ok) {
        await loadAll();
        flash("success", `Đã xóa ảnh "${item.filename}".`);
      } else {
        flash("error", "Xóa ảnh thất bại.");
      }
    } catch {
      flash("error", "Lỗi mạng khi xóa ảnh.");
    }
  };

  const handleCleanOrphans = async () => {
    if (orphanCount === 0) return;
    if (
      !window.confirm(
        `Xóa ${orphanCount} ảnh chưa gắn vào sản phẩm/trang chủ nào để giải phóng dung lượng?`
      )
    ) {
      return;
    }
    try {
      const res = await fetch("/api/admin/media?mode=orphans", {
        method: "DELETE",
        credentials: "same-origin",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        deletedCount?: number;
        freedBytes?: number;
      };
      if (res.ok && data.ok) {
        await loadAll();
        flash(
          "success",
          `Đã dọn ${data.deletedCount ?? 0} ảnh thừa, giải phóng ${formatBytes(
            data.freedBytes ?? 0
          )}.`
        );
      }
    } catch {
      flash("error", "Không thể dọn ảnh thừa.");
    }
  };

  const handleCopyUrl = async (item: MediaLibraryItem) => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const handleRestoreVersion = async (entry: HistoryEntry) => {
    const label = new Date(entry.createdAt).toLocaleString("vi-VN");
    if (
      !window.confirm(
        `Khôi phục toàn bộ website về bản lưu lúc ${label} (${entry.productCount} sản phẩm)?`
      )
    ) {
      return;
    }
    setRestoringId(entry.id);
    try {
      const res = await fetch("/api/admin/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ id: entry.id }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        config?: SiteConfig;
        error?: string;
      };
      if (res.ok && data.ok && data.config) {
        applyRestoredConfig(data.config);
        await loadAll();
        flash("success", `Đã khôi phục web về bản sao lưu lúc ${label}!`);
      } else {
        flash("error", data.error || "Khôi phục thất bại.");
      }
    } catch {
      flash("error", "Lỗi mạng khi khôi phục.");
    } finally {
      setRestoringId(null);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `si-impexp-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SiteConfig;
      if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.collections)) {
        flash("error", "File backup JSON không đúng định dạng website SI.");
        return;
      }
      if (
        !window.confirm(
          `Nhập bản backup gồm ${parsed.collections.length} bộ sưu tập & ${parsed.products.length} sản phẩm và đẩy thẳng lên web chính?`
        )
      ) {
        return;
      }
      const res = await publishChanges(parsed);
      if (res.ok) {
        await loadAll();
        flash("success", "Đã nhập file backup và xuất bản lên web chính!");
      } else {
        flash("error", res.error || "Nhập backup thất bại.");
      }
    } catch {
      flash("error", "Không đọc được file JSON. Vui lòng kiểm tra lại.");
    }
  };

  const usedPct = Math.min(100, (totalBytes / Math.max(1, quotaBytes)) * 100);
  const estRemainingPhotos = Math.max(
    0,
    Math.floor((quotaBytes - totalBytes) / (55 * 1024))
  );

  const filtered =
    folder === "all"
      ? items
      : folder === "orphans"
      ? items.filter((i) => !i.inUse)
      : items.filter((i) => i.folder === folder);

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div
          className={`rounded-sm border px-4 py-3 text-xs font-medium ${
            statusMsg.type === "success"
              ? "border-[#2C4035]/30 bg-[#2C4035]/10 text-[#2C4035]"
              : "border-[#B8432E]/35 bg-[#B8432E]/10 text-[#B8432E]"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Storage Quota Card */}
      <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              <span className="swiss-label text-[#2C4035]">
                Neon Postgres Cloud • Singapore (sin1)
              </span>
            </div>
            <h2 className="mt-1.5 text-lg font-semibold text-[#141413]">
              {formatBytes(totalBytes)}{" "}
              <span className="text-sm font-normal text-[#5E5B54]">
                / {formatBytes(quotaBytes)} miễn phí ({usedPct.toFixed(2)}%)
              </span>
            </h2>
            <p className="mt-1 text-xs text-[#5E5B54]">
              Đang lưu <strong>{items.length}</strong> ảnh (tự nén WebP + khử
              trùng lặp SHA-256 + cache CDN toàn cầu). Còn tải thêm được khoảng{" "}
              <strong>~{estRemainingPhotos.toLocaleString("vi-VN")} ảnh</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {orphanCount > 0 && (
              <button
                type="button"
                onClick={() => void handleCleanOrphans()}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#B8432E]/40 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#B8432E] hover:bg-[#B8432E]/10"
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Dọn {orphanCount} ảnh thừa</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-2 text-xs font-medium text-[#141413] hover:border-[#141413]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                strokeWidth={1.5}
              />
              <span>Làm mới</span>
            </button>
          </div>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EAE6DF]">
          <div
            className="h-full rounded-full bg-[#2C4035] transition-all duration-500"
            style={{ width: `${Math.max(usedPct, items.length > 0 ? 1 : 0)}%` }}
          />
        </div>
      </div>

      {/* Drag & Drop Batch Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const files = Array.from(e.dataTransfer.files ?? []);
          void handleBatchUpload(files);
        }}
        className={`flex flex-col items-center justify-center rounded-sm border-2 border-dashed p-6 text-center transition-colors sm:p-8 ${
          isDragging
            ? "border-[#B8432E] bg-[#B8432E]/5"
            : "border-[#D5CFC4] bg-[#FAF9F6]"
        }`}
      >
        <Upload className="mb-2 h-7 w-7 text-[#B8432E]" strokeWidth={1.5} />
        <p className="text-sm font-semibold text-[#141413]">
          {uploadingMsg ?? "Tải hàng loạt nhiều ảnh lên Kho dùng chung"}
        </p>
        <p className="mt-1 max-w-md text-xs text-[#5E5B54]">
          Kéo thả ảnh từ máy tính vào đây hoặc chọn nhiều ảnh cùng lúc trên điện
          thoại. Sau đó bạn có thể chọn nhanh để gắn vào bất kỳ sản phẩm nào.
        </p>
        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#B8432E] px-4 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-[#963220] active:scale-[0.97]">
          <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{uploadingMsg ? "Đang xử lý..." : "Chọn nhiều ảnh từ máy"}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={Boolean(uploadingMsg)}
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              void handleBatchUpload(files);
            }}
            className="sr-only"
          />
        </label>
      </div>

      {/* Uploaded Media Grid */}
      <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#D5CFC4] pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: `Tất cả (${items.length})` },
              { id: "products", label: "Sản phẩm" },
              { id: "collections", label: "Bộ sưu tập" },
              { id: "homepage", label: "Trang chủ" },
              { id: "brand", label: "Logo" },
              { id: "orphans", label: `Chưa dùng (${orphanCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFolder(tab.id)}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
                  folder === tab.id
                    ? "bg-[#141413] text-[#FAF9F6]"
                    : "border border-[#D5CFC4] bg-[#F3F1EC] text-[#5E5B54] hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading && items.length === 0 ? (
          <p className="py-12 text-center font-mono text-xs text-[#8A857C]">
            Đang tải ảnh...
          </p>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center text-[#8A857C]">
            <ImageIcon className="mb-2 h-8 w-8 opacity-50" strokeWidth={1.3} />
            <p className="text-sm font-medium text-[#5E5B54]">
              Chưa có ảnh tự tải nào trong mục này
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FFFFFF]"
              >
                <div className="relative aspect-[4/3] bg-[#F3F1EC]">
                  <img
                    src={item.url}
                    alt={item.filename}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-1.5 top-1.5 rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase ${
                      item.inUse
                        ? "bg-[#2C4035]/90 text-white"
                        : "bg-[#141413]/75 text-[#EAE6DF]"
                    }`}
                  >
                    {item.inUse ? "Đang dùng" : "Chưa gắn"}
                  </span>
                </div>
                <div className="space-y-1.5 p-2">
                  <p
                    className="truncate text-[11px] font-medium text-[#141413]"
                    title={item.filename}
                  >
                    {item.filename}
                  </p>
                  <p className="font-mono text-[10px] text-[#8A857C]">
                    {formatBytes(item.sizeBytes)} • {item.folder}
                  </p>
                  <div className="flex items-center gap-1 pt-0.5">
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] py-1 text-[10px] font-medium text-[#141413] hover:border-[#141413]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3 w-3 text-[#2C4035]" />
                          <span>Đã copy</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy link</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteOne(item)}
                      title="Xóa ảnh"
                      className="rounded-sm border border-[#B8432E]/30 bg-[#FAF9F6] p-1 text-[#B8432E] hover:bg-[#B8432E]/10"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Automatic Publish History & JSON Backup */}
      <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5CFC4] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold text-[#141413]">
                Sao lưu tự động (10 phiên bản gần nhất) &amp; Xuất/Nhập JSON
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-[#5E5B54]">
              Mỗi lần bấm lưu, hệ thống tự giữ lại 1 bản dự phòng để bạn khôi
              phục bất cứ lúc nào nếu lỡ xóa nhầm.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[#141413] hover:border-[#141413]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Tải backup (.json)</span>
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#141413] hover:border-[#141413]">
              <FileUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Nhập backup</span>
              <input
                type="file"
                accept="application/json,.json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  void handleImportJson(file);
                }}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {history.length === 0 ? (
          <p className="mt-4 text-xs text-[#8A857C]">
            Chưa có bản sao lưu lịch sử nào. Bản đầu tiên sẽ tự tạo ngay khi bạn
            bấm &ldquo;Lưu &amp; Xuất bản&rdquo;.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EAE6DF] rounded-sm border border-[#D5CFC4] bg-[#FFFFFF]">
            {history.map((entry, idx) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-mono font-medium text-[#141413]">
                    {new Date(entry.createdAt).toLocaleString("vi-VN")}
                  </span>
                  {idx === 0 && (
                    <span className="ml-2 rounded-sm bg-[#2C4035]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#2C4035]">
                      Đang chạy
                    </span>
                  )}
                  <p className="mt-0.5 text-[11px] text-[#5E5B54]">
                    {entry.collectionCount} bộ sưu tập • {entry.productCount}{" "}
                    sản phẩm • bởi {entry.createdBy || "admin"}
                  </p>
                </div>
                {idx > 0 && (
                  <button
                    type="button"
                    disabled={restoringId === entry.id}
                    onClick={() => void handleRestoreVersion(entry)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium text-[#141413] hover:border-[#B8432E] hover:text-[#B8432E] disabled:opacity-50"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>
                      {restoringId === entry.id ? "Đang khôi phục..." : "Khôi phục"}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
