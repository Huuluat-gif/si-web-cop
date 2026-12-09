"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Layers,
  Image as ImageIcon,
  Upload,
  Check,
  Camera,
  FolderOpen,
  Loader2,
  ArrowUp,
  ArrowDown,
  ArrowUpToLine,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Collection } from "@/types/site";
import { optimizeAndCropImage } from "@/lib/imageOptimizer";
import { MediaPickerModal } from "./MediaPickerModal";

const COVER_PRESETS = [
  { label: "Dừa", url: "/images/prod-coconut.jpg" },
  { label: "Dầu dừa VCO", url: "/images/prod-vco-oil.jpg" },
  { label: "Eco-Friendly", url: "/images/prod-eco-friendly.jpg" },
  { label: "Trái cây tươi", url: "/images/prod-fresh-fruits.jpg" },
  { label: "Thảo mộc", url: "/images/prod-herbs.jpg" },
  { label: "Nguyên liệu nhang", url: "/images/prod-incense-raw.jpg" },
  { label: "Mây đan Rattan", url: "/images/prod-rattan.jpg" },
  { label: "Rong nho", url: "/images/prod-sea-grapes.jpg" },
  { label: "Rong biển", url: "/images/prod-seaweed.jpg" },
  { label: "Benzoin", url: "/images/prod-benzoin.jpg" },
  { label: "Trái cây IQF", url: "/images/prod-frozen-fruit.jpg" },
  { label: "Rau củ IQF", url: "/images/prod-frozen-veg.jpg" },
  { label: "Trái cây sấy", url: "/images/prod-dried-fruit.jpg" },
  { label: "Rau củ sấy", url: "/images/prod-dried-veg.jpg" },
  { label: "Sacha Inchi", url: "/images/prod-sacha-inchi.jpg" },
];

const EMPTY_COL: Omit<Collection, "id"> = {
  nameVi: "",
  nameEn: "",
  descriptionVi: "",
  descriptionEn: "",
  imageUrl: "/images/prod-coconut.jpg",
};

const INPUT_CLASS =
  "w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none";

export function CollectionManager() {
  const {
    config,
    addCollection,
    updateCollection,
    deleteCollection,
    reorderCollection,
  } = useSiteConfig();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Collection, "id">>(EMPTY_COL);
  const [isOptimizingCover, setIsOptimizingCover] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [coverNote, setCoverNote] = useState<string | null>(null);
  const [coverError, setCoverError] = useState<string | null>(null);
  const [quickColId, setQuickColId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleQuickSwapCover = async (col: Collection, file?: File) => {
    if (!file || quickColId) return;
    setQuickColId(col.id);
    try {
      const result = await optimizeAndCropImage(file, {
        targetWidth: 1200,
        targetHeight: 675,
        quality: 0.8,
        folder: "collections",
      });
      await updateCollection(col.id, { imageUrl: result.url });
    } catch (err) {
      window.alert(
        err instanceof Error ? err.message : "Đổi ảnh bìa thất bại."
      );
    } finally {
      setQuickColId(null);
    }
  };

  const handleUploadCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsOptimizingCover(true);
    setCoverError(null);
    try {
      const result = await optimizeAndCropImage(file, {
        targetWidth: 1200,
        targetHeight: 675,
        quality: 0.8,
        folder: "collections",
      });
      setForm((prev) => ({ ...prev, imageUrl: result.url }));
      const dimText =
        result.width > 0 ? ` (${result.width}×${result.height})` : "";
      setCoverNote(
        `Đã tải lên Cloud${dimText} • ${result.originalSizeKB}KB → ${result.optimizedSizeKB}KB`
      );
    } catch (err) {
      setCoverError(
        err instanceof Error
          ? err.message
          : "Không thể tải ảnh bìa lên máy chủ. Vui lòng thử file JPG/PNG/WebP."
      );
    } finally {
      setIsOptimizingCover(false);
    }
  };

  const countProducts = (colId: string) =>
    config.products.filter((p) => p.collectionId === colId).length;

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_COL);
    setCoverNote(null);
    setCoverError(null);
    setModalOpen(true);
  };

  const openEdit = (col: Collection) => {
    setEditingId(col.id);
    setCoverNote(null);
    setCoverError(null);
    setForm({
      nameVi: col.nameVi,
      nameEn: col.nameEn,
      descriptionVi: col.descriptionVi,
      descriptionEn: col.descriptionEn,
      imageUrl: col.imageUrl,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOptimizingCover || isSaving) return;
    if (!form.nameVi.trim()) {
      setCoverError("Vui lòng nhập tên bộ sưu tập.");
      return;
    }
    const payload = {
      ...form,
      nameEn: form.nameEn.trim() || form.nameVi.trim(),
      descriptionEn: form.descriptionEn.trim() || form.descriptionVi.trim(),
    };
    setIsSaving(true);
    setCoverError(null);
    try {
      const res = editingId
        ? await updateCollection(editingId, payload)
        : await addCollection(payload);
      if (res.ok) {
        setModalOpen(false);
      } else {
        setCoverError(res.error || "Lưu lên máy chủ thất bại. Vui lòng thử lại.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (col: Collection) => {
    if (config.collections.length <= 1) {
      window.alert("Cần giữ lại ít nhất 1 bộ sưu tập sản phẩm.");
      return;
    }
    if (
      window.confirm(
        `Xóa bộ sưu tập "${col.nameVi}"? Các sản phẩm thuộc bộ sưu tập này sẽ được chuyển sang bộ sưu tập đầu tiên.`
      )
    ) {
      deleteCollection(col.id);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
            Danh sách Bộ Sưu Tập{" "}
            <span className="font-mono text-xs text-[#5E5B54] tabular-nums">
              ({config.collections.length})
            </span>
          </h2>
          <p className="mt-0.5 text-xs text-[#5E5B54]">
            Mỗi bộ sưu tập tương ứng một nhóm sản phẩm riêng biệt hiển thị trên
            Storefront.
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#B8432E] px-4 py-2.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          <span>Thêm Bộ sưu tập mới</span>
        </motion.button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {config.collections.map((col, idx) => (
          <div
            key={col.id}
            className="flex flex-col overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
          >
            <div className="group relative aspect-[16/9] border-b border-[#D5CFC4] bg-[#EAE6DF]">
              <img
                src={col.imageUrl || "/images/prod-coconut.jpg"}
                alt={col.nameVi}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-sm bg-[#141413]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-3 top-3 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]/95 px-2 py-0.5 font-mono text-[10px] font-medium text-[#141413] tabular-nums">
                {countProducts(col.id)} SKU
              </span>
              <label className="absolute bottom-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1 rounded-sm bg-[#141413]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF9F6] backdrop-blur-sm transition-colors hover:bg-[#B8432E]">
                {quickColId === col.id ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Đang tải...</span>
                  </>
                ) : (
                  <>
                    <Camera className="h-3 w-3" />
                    <span>Đổi ảnh bìa</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  disabled={Boolean(quickColId)}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    void handleQuickSwapCover(col, f);
                  }}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                {col.nameVi}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#8A857C]">
                {col.nameEn}
              </p>
              <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#5E5B54]">
                {col.descriptionVi}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5CFC4] pt-3.5">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => void reorderCollection(col.id, "top")}
                    title="Đưa Bộ sưu tập này lên vị trí #01"
                    className="inline-flex items-center gap-0.5 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1 text-[11px] font-medium text-[#141413] hover:border-[#2C4035] hover:text-[#2C4035] disabled:opacity-30"
                  >
                    <ArrowUpToLine className="h-3 w-3" />
                    <span>Đầu</span>
                  </button>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => void reorderCollection(col.id, "up")}
                    title="Lên trước"
                    className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-1 text-[#141413] hover:border-[#141413] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === config.collections.length - 1}
                    onClick={() => void reorderCollection(col.id, "down")}
                    title="Xuống sau"
                    className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-1 text-[#141413] hover:border-[#141413] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(col)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6]"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Sửa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(col)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E] hover:text-[#B8432E]"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Xóa</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-[#141413]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              className="relative z-10 flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
            >
              <div className="flex items-center justify-between border-b border-[#D5CFC4] bg-[#EAE6DF] px-6 py-4">
                <div className="flex items-center gap-2">
                  <Layers
                    className="h-4 w-4 text-[#B8432E]"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-[15px] font-semibold text-[#141413]">
                    {editingId ? "Chỉnh sửa Bộ sưu tập" : "Tạo Bộ sưu tập mới"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#D5CFC4]/50 hover:text-[#141413]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <form
                onSubmit={handleSave}
                className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Tên Bộ sưu tập (Tiếng Việt) *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.nameVi}
                      onChange={(e) =>
                        setForm({ ...form, nameVi: e.target.value })
                      }
                      placeholder="VD: Trà & Thảo Mộc Xuất Khẩu"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Collection Name (English)
                    </label>
                    <input
                      type="text"
                      value={form.nameEn}
                      onChange={(e) =>
                        setForm({ ...form, nameEn: e.target.value })
                      }
                      placeholder="e.g. Export Tea & Botanicals"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                    Mô tả ngắn (Tiếng Việt)
                  </label>
                  <textarea
                    rows={2}
                    value={form.descriptionVi}
                    onChange={(e) =>
                      setForm({ ...form, descriptionVi: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                    Short Description (English)
                  </label>
                  <textarea
                    rows={2}
                    value={form.descriptionEn}
                    onChange={(e) =>
                      setForm({ ...form, descriptionEn: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <label className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
                      <ImageIcon
                        className="h-3.5 w-3.5 text-[#8A857C]"
                        strokeWidth={1.5}
                      />
                      <span>Ảnh bìa Bộ sưu tập (Tự cắt 16:9 & Tối ưu)</span>
                    </label>
                    {coverNote && (
                      <span className="inline-flex items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2 py-0.5 font-mono text-[10px] text-[#2C4035]">
                        <Check className="h-3 w-3" strokeWidth={1.5} />
                        {coverNote}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative aspect-[16/9] w-36 shrink-0 overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                      {form.imageUrl ? (
                        <>
                          <img
                            src={form.imageUrl}
                            alt="Cover preview"
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, imageUrl: "" }))
                            }
                            title="Xóa ảnh bìa"
                            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-sm bg-[#141413]/85 text-[#FAF9F6] transition-colors hover:bg-[#B8432E]"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-mono text-[10px] text-[#8A857C]">
                          Chưa có ảnh
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#B8432E] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97]">
                          <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>
                            {isOptimizingCover
                              ? "Đang cắt & tối ưu..."
                              : "Tải ảnh từ máy (16:9)"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isOptimizingCover}
                            onChange={handleUploadCover}
                            className="sr-only"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setPickerOpen(true)}
                          className="inline-flex items-center gap-1 rounded-sm border border-[#141413] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6]"
                        >
                          <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Kho ảnh</span>
                        </button>
                        {form.imageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, imageUrl: "" }))
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-[#B8432E]/35 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#B8432E] transition-colors hover:bg-[#B8432E]/10"
                          >
                            <Trash2
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                            <span>Xóa ảnh</span>
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={
                          form.imageUrl.startsWith("data:") ? "" : form.imageUrl
                        }
                        onChange={(e) =>
                          setForm({ ...form, imageUrl: e.target.value })
                        }
                        placeholder={
                          form.imageUrl.startsWith("data:")
                            ? "Đang dùng ảnh đã tự cắt & tối ưu từ máy (hoặc dán URL mới)"
                            : "Hoặc dán đường dẫn ảnh (/images/... hoặc https://...)"
                        }
                        className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:outline-none"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {COVER_PRESETS.map((img) => (
                          <button
                            key={img.url}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, imageUrl: img.url })
                            }
                            className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E] hover:text-[#141413]"
                          >
                            {img.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {coverError && (
                  <div className="rounded-sm border border-[#B8432E]/40 bg-[#B8432E]/10 px-3 py-2 text-xs font-medium text-[#B8432E]">
                    {coverError}
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 border-t border-[#D5CFC4] pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    disabled={isSaving}
                    className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-[#5E5B54] transition-colors hover:border-[#141413] hover:text-[#141413] disabled:opacity-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isOptimizingCover || isSaving}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#B8432E] px-5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97] disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" strokeWidth={1.5} />
                    <span>
                      {isOptimizingCover
                        ? "Đang tải ảnh lên Cloud..."
                        : isSaving
                        ? "Đang lưu lên web..."
                        : editingId
                        ? "Lưu & Đẩy lên web"
                        : "Tạo & Đẩy lên web"}
                    </span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        multiple={false}
        folder="collections"
        title="Chọn ảnh bìa Bộ sưu tập từ Kho ảnh Cloud"
        onSelect={(urls) => {
          if (urls[0]) {
            setForm((prev) => ({ ...prev, imageUrl: urls[0] }));
            setCoverNote("Đã chọn ảnh bìa từ Kho ảnh Cloud.");
          }
        }}
      />
    </div>
  );
}
