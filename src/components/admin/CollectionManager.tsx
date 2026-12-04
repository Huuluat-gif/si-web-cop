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
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Collection } from "@/types/site";

const COVER_PRESETS = [
  { label: "Dừa", url: "/images/prod-coconut.jpg" },
  { label: "Thủ công Eco", url: "/images/prod-handicraft.jpg" },
  { label: "Cà phê", url: "/images/prod-coffee.jpg" },
  { label: "Tiêu đen", url: "/images/prod-pepper.jpg" },
  { label: "Hạt điều", url: "/images/prod-cashew.jpg" },
  { label: "Quế & Hồi", url: "/images/prod-cinnamon.jpg" },
  { label: "Trái cây sấy", url: "/images/prod-dried-fruit.jpg" },
  { label: "Gạo & Hữu cơ", url: "/images/prod-rice.jpg" },
  { label: "Thức ăn chăn nuôi", url: "/images/prod-animal-feed.jpg" },
  { label: "Rong biển", url: "/images/prod-seaweed.jpg" },
  { label: "Thú cưng", url: "/images/prod-pet-chew.jpg" },
];

const EMPTY_COL: Omit<Collection, "id"> = {
  nameVi: "",
  nameEn: "",
  descriptionVi: "",
  descriptionEn: "",
  imageUrl: "/images/prod-coffee.jpg",
};

export function CollectionManager() {
  const { config, addCollection, updateCollection, deleteCollection } =
    useSiteConfig();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Collection, "id">>(EMPTY_COL);

  const countProducts = (colId: string) =>
    config.products.filter((p) => p.collectionId === colId).length;

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_COL);
    setModalOpen(true);
  };

  const openEdit = (col: Collection) => {
    setEditingId(col.id);
    setForm({
      nameVi: col.nameVi,
      nameEn: col.nameEn,
      descriptionVi: col.descriptionVi,
      descriptionEn: col.descriptionEn,
      imageUrl: col.imageUrl,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nameVi.trim()) return;
    const payload = {
      ...form,
      nameEn: form.nameEn.trim() || form.nameVi.trim(),
      descriptionEn: form.descriptionEn.trim() || form.descriptionVi.trim(),
    };
    if (editingId) {
      updateCollection(editingId, payload);
    } else {
      addCollection(payload);
    }
    setModalOpen(false);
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
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Danh sách Bộ Sưu Tập ({config.collections.length})
          </h2>
          <p className="text-xs text-slate-500">
            Mỗi bộ sưu tập tương ứng một nhóm sản phẩm riêng biệt hiển thị trên
            Storefront.
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Bộ sưu tập mới</span>
        </motion.button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {config.collections.map((col, idx) => (
          <div
            key={col.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative aspect-[16/9] bg-slate-100">
              <img
                src={col.imageUrl || "/images/prod-coffee.jpg"}
                alt={col.nameVi}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-lg bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                0{idx + 1}
              </span>
              <span className="absolute right-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-800">
                {countProducts(col.id)} sản phẩm
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-base font-bold text-slate-900">
                {col.nameVi}
              </h3>
              <p className="text-xs font-medium text-slate-400">{col.nameEn}</p>
              <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                {col.descriptionVi}
              </p>

              <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3.5">
                <button
                  type="button"
                  onClick={() => openEdit(col)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Chỉnh sửa</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(col)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Xóa</span>
                </button>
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
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-700" />
                  <h3 className="text-base font-bold text-slate-900">
                    {editingId ? "Chỉnh sửa Bộ sưu tập" : "Tạo Bộ sưu tập mới"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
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
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Collection Name (English)
                    </label>
                    <input
                      type="text"
                      value={form.nameEn}
                      onChange={(e) =>
                        setForm({ ...form, nameEn: e.target.value })
                      }
                      placeholder="e.g. Export Tea & Botanicals"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mô tả ngắn (Tiếng Việt)
                  </label>
                  <textarea
                    rows={2}
                    value={form.descriptionVi}
                    onChange={(e) =>
                      setForm({ ...form, descriptionVi: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Short Description (English)
                  </label>
                  <textarea
                    rows={2}
                    value={form.descriptionEn}
                    onChange={(e) =>
                      setForm({ ...form, descriptionEn: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                    <span>Ảnh bìa Bộ sưu tập</span>
                  </label>
                  <div className="flex gap-3">
                    <img
                      src={form.imageUrl || "/images/prod-coffee.jpg"}
                      alt="Cover preview"
                      className="h-16 w-20 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={form.imageUrl}
                        onChange={(e) =>
                          setForm({ ...form, imageUrl: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {COVER_PRESETS.map((img) => (
                          <button
                            key={img.url}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, imageUrl: img.url })
                            }
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-emerald-500 hover:text-emerald-700"
                          >
                            {img.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <Save className="h-4 w-4" />
                    <span>{editingId ? "Lưu thay đổi" : "Tạo Bộ sưu tập"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
