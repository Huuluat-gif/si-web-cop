"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Pencil,
  Copy,
  Trash2,
  Star,
  X,
  Save,
  Image as ImageIcon,
  Upload,
  Check,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Product } from "@/types/site";
import { optimizeAndCropImage } from "@/lib/imageOptimizer";

const BUILTIN_IMAGES = [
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

const INPUT_CLASS =
  "w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none";

export function ProductManager() {
  const {
    config,
    addProduct,
    updateProduct,
    duplicateProduct,
    deleteProduct,
  } = useSiteConfig();

  const defaultColId = config.collections[0]?.id ?? "";

  const makeEmptyForm = (): Omit<Product, "id"> => ({
    name: "",
    nameEn: "",
    collectionId: defaultColId,
    origin: "Việt Nam",
    packagingSpec: "Bao PP/PE 25kg hoặc thùng carton xuất khẩu",
    moq: "5 MT (LCL / 20ft FCL)",
    priceLabel: "FOB Cát Lái — Liên hệ báo giá",
    imageUrl: "/images/prod-coffee.jpg",
    gallery: [],
    description: "",
    descriptionEn: "",
    featured: false,
    specs: {
      moisture: "Max 12.5%",
      shelfLife: "24 tháng / months",
      hsCode: "",
      portOfLoading: "Cat Lai Port, HCMC",
    },
  });

  const [search, setSearch] = useState("");
  const [colFilter, setColFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(makeEmptyForm);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [isOptimizingMain, setIsOptimizingMain] = useState(false);
  const [isOptimizingGallery, setIsOptimizingGallery] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [optimizeNote, setOptimizeNote] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUploadMainImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsOptimizingMain(true);
    setUploadError(null);
    try {
      const result = await optimizeAndCropImage(file, {
        targetWidth: 1000,
        targetHeight: 750,
        quality: 0.8,
        folder: "products",
      });
      setForm((prev) => ({ ...prev, imageUrl: result.url }));
      const dimText =
        result.width > 0 ? ` (${result.width}×${result.height})` : "";
      setOptimizeNote(
        `Đã tải ảnh chính lên Cloud${dimText} • ${result.originalSizeKB}KB → ${result.optimizedSizeKB}KB`
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể tải ảnh lên máy chủ. Vui lòng thử file JPG/PNG/WebP.";
      setUploadError(msg);
    } finally {
      setIsOptimizingMain(false);
    }
  };

  const handleUploadGalleryImages = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setIsOptimizingGallery(true);
    setUploadError(null);
    try {
      const results = [];
      for (const file of files) {
        const res = await optimizeAndCropImage(file, {
          targetWidth: 1000,
          targetHeight: 750,
          quality: 0.78,
          folder: "products",
        });
        results.push(res);
      }
      const addedUrls = results.map((r) => r.url);
      const totalOrig = results.reduce((s, r) => s + r.originalSizeKB, 0);
      const totalOpt = results.reduce((s, r) => s + r.optimizedSizeKB, 0);
      setForm((prev) => ({
        ...prev,
        gallery: [...(prev.gallery ?? []), ...addedUrls],
      }));
      setOptimizeNote(
        `Đã tải ${results.length} ảnh phụ lên Cloud • ${totalOrig}KB → ${totalOpt}KB`
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Có lỗi khi tải ảnh phụ lên máy chủ. Vui lòng thử lại.";
      setUploadError(msg);
    } finally {
      setIsOptimizingGallery(false);
    }
  };

  const handleAddGalleryUrl = () => {
    const url = galleryUrlInput.trim();
    if (!url) return;
    setForm((prev) => ({
      ...prev,
      gallery: [...(prev.gallery ?? []), url],
    }));
    setGalleryUrlInput("");
  };

  const handleRemoveGalleryIndex = (idxToRemove: number) => {
    setForm((prev) => ({
      ...prev,
      gallery: (prev.gallery ?? []).filter((_, idx) => idx !== idxToRemove),
    }));
  };

  const handlePromoteGalleryToMain = (idx: number) => {
    const targetUrl = (form.gallery ?? [])[idx];
    if (!targetUrl) return;
    setForm((prev) => {
      const nextGallery = (prev.gallery ?? []).filter((_, i) => i !== idx);
      if (prev.imageUrl) {
        nextGallery.unshift(prev.imageUrl);
      }
      return {
        ...prev,
        imageUrl: targetUrl,
        gallery: nextGallery,
      };
    });
  };

  const getColName = (id: string) =>
    config.collections.find((c) => c.id === id)?.nameVi ?? "Chưa phân loại";

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return config.products.filter((p) => {
      if (colFilter !== "all" && p.collectionId !== colFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
        p.origin.toLowerCase().includes(q)
      );
    });
  }, [config.products, search, colFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(makeEmptyForm());
    setGalleryUrlInput("");
    setOptimizeNote(null);
    setUploadError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setGalleryUrlInput("");
    setOptimizeNote(null);
    setUploadError(null);
    setForm({
      name: p.name,
      nameEn: p.nameEn ?? "",
      collectionId: p.collectionId || defaultColId,
      origin: p.origin,
      packagingSpec: p.packagingSpec,
      moq: p.moq,
      priceLabel: p.priceLabel,
      imageUrl: p.imageUrl,
      gallery: p.gallery ?? [],
      description: p.description,
      descriptionEn: p.descriptionEn ?? "",
      featured: p.featured,
      specs: {
        moisture: p.specs?.moisture ?? "",
        shelfLife: p.specs?.shelfLife ?? "",
        hsCode: p.specs?.hsCode ?? "",
        portOfLoading: p.specs?.portOfLoading ?? "",
      },
    });
    setModalOpen(true);
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isOptimizingMain || isOptimizingGallery || isSaving) return;
    if (!form.name.trim()) {
      setUploadError("Vui lòng nhập tên sản phẩm trước khi lưu.");
      return;
    }
    setIsSaving(true);
    setUploadError(null);
    try {
      const res = editingId
        ? await updateProduct(editingId, form)
        : await addProduct(form);
      if (res.ok) {
        setModalOpen(false);
      } else {
        setUploadError(
          res.error || "Lưu lên máy chủ thất bại. Vui lòng thử lại."
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (p: Product) => {
    if (window.confirm(`Xóa sản phẩm "${p.name}" khỏi danh mục xuất khẩu?`)) {
      deleteProduct(p.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A857C]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm sản phẩm, xuất xứ..."
              className="w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] py-2 pl-10 pr-3 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none"
            />
          </div>
          <select
            value={colFilter}
            onChange={(e) => setColFilter(e.target.value)}
            className="rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3.5 py-2 text-sm font-medium text-[#141413] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none"
          >
            <option value="all">Tất cả Bộ sưu tập</option>
            {config.collections.map((col) => (
              <option key={col.id} value={col.id}>
                {col.nameVi}
              </option>
            ))}
          </select>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#B8432E] px-4 py-2.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          <span>Thêm sản phẩm mới</span>
        </motion.button>
      </div>

      {/* Data Table */}
      <div className="overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D5CFC4] bg-[#EAE6DF] font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
              <tr>
                <th className="px-5 py-3.5">Sản phẩm</th>
                <th className="px-4 py-3.5">Bộ sưu tập</th>
                <th className="px-4 py-3.5">Xuất xứ</th>
                <th className="px-4 py-3.5">MOQ & Đóng gói</th>
                <th className="px-4 py-3.5 text-center">Nổi bật</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5CFC4]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-[#5E5B54]"
                  >
                    Không có sản phẩm nào phù hợp. Nhấn &ldquo;Thêm sản phẩm
                    mới&rdquo; để tạo.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="transition-colors hover:bg-[#F3F1EC]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.imageUrl || "/images/prod-coffee.jpg"}
                          alt={p.name}
                          className="h-12 w-12 shrink-0 rounded-sm border border-[#D5CFC4] object-cover"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate font-medium text-[#141413]">
                            {p.name}
                          </p>
                          <p className="truncate text-xs text-[#5E5B54]">
                            {p.priceLabel}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 text-xs font-medium text-[#141413]">
                        {getColName(p.collectionId)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-[#5E5B54]">
                      {p.origin}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-medium text-[#2C4035] tabular-nums">
                        {p.moq}
                      </p>
                      <p className="max-w-[200px] truncate text-[11px] text-[#5E5B54]">
                        {p.packagingSpec}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(p.id, { featured: !p.featured })
                        }
                        title="Bật/tắt hiển thị ở mục Sản phẩm Nổi bật đầu trang"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors ${
                          p.featured
                            ? "border-[#B8432E]/30 bg-[#B8432E]/10 text-[#B8432E]"
                            : "border-[#D5CFC4] bg-[#F3F1EC] text-[#8A857C] hover:border-[#B8432E] hover:text-[#B8432E]"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            p.featured ? "fill-[#B8432E]" : ""
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          title="Chỉnh sửa"
                          className="rounded-sm p-2 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413]"
                        >
                          <Pencil className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateProduct(p.id)}
                          title="Nhân bản"
                          className="rounded-sm p-2 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413]"
                        >
                          <Copy className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          title="Xóa"
                          className="rounded-sm p-2 text-[#5E5B54] transition-colors hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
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
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
            >
              <div className="flex items-center justify-between border-b border-[#D5CFC4] bg-[#EAE6DF] px-6 py-4">
                <h3 className="text-[15px] font-semibold text-[#141413]">
                  {editingId ? "Chỉnh sửa Sản phẩm" : "Thêm Sản phẩm Xuất khẩu"}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#D5CFC4]/50 hover:text-[#141413]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <form
                id="product-crud-form"
                onSubmit={handleSave}
                className="flex-1 space-y-4 overflow-y-auto p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Tên sản phẩm (Tiếng Việt) *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="VD: Cà phê Arabica Cầu Đất Grade 1"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Product Name (English — tùy chọn)
                    </label>
                    <input
                      type="text"
                      value={form.nameEn}
                      onChange={(e) =>
                        setForm({ ...form, nameEn: e.target.value })
                      }
                      placeholder="e.g. Cau Dat Arabica Grade 1"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Thuộc Bộ Sưu Tập
                    </label>
                    <select
                      value={form.collectionId}
                      onChange={(e) =>
                        setForm({ ...form, collectionId: e.target.value })
                      }
                      className={INPUT_CLASS}
                    >
                      {config.collections.map((col) => (
                        <option key={col.id} value={col.id}>
                          {col.nameVi} ({col.nameEn})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Vùng trồng / Xuất xứ
                    </label>
                    <input
                      type="text"
                      value={form.origin}
                      onChange={(e) =>
                        setForm({ ...form, origin: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      MOQ (Đơn hàng tối thiểu)
                    </label>
                    <input
                      type="text"
                      value={form.moq}
                      onChange={(e) =>
                        setForm({ ...form, moq: e.target.value })
                      }
                      className={`${INPUT_CLASS} font-mono tabular-nums`}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Nhãn giá / Điều kiện báo giá
                    </label>
                    <input
                      type="text"
                      value={form.priceLabel}
                      onChange={(e) =>
                        setForm({ ...form, priceLabel: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Quy cách đóng gói (Packaging Spec)
                    </label>
                    <input
                      type="text"
                      value={form.packagingSpec}
                      onChange={(e) =>
                        setForm({ ...form, packagingSpec: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-4">
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
                        <ImageIcon
                          className="h-3.5 w-3.5 text-[#8A857C]"
                          strokeWidth={1.5}
                        />
                        <span>Ảnh đại diện chính (Tự cắt 4:3 & Tối ưu)</span>
                      </label>
                      {optimizeNote && (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2 py-0.5 font-mono text-[10px] text-[#2C4035]">
                          <Check className="h-3 w-3" strokeWidth={1.5} />
                          {optimizeNote}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-3.5 sm:flex-row">
                      <div className="relative aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                        {form.imageUrl ? (
                          <>
                            <img
                              src={form.imageUrl}
                              alt="Preview"
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, imageUrl: "" }))
                              }
                              title="Xóa ảnh chính"
                              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-sm bg-[#141413]/85 text-[#FAF9F6] transition-colors hover:bg-[#B8432E]"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          </>
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center font-mono text-[10px] text-[#8A857C]">
                            <ImageIcon
                              className="mb-1 h-4 w-4 opacity-60"
                              strokeWidth={1.5}
                            />
                            <span>Chưa có ảnh</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#B8432E] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97]">
                            <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>
                              {isOptimizingMain
                                ? "Đang cắt & tối ưu..."
                                : "Tải ảnh từ máy (Tự cắt 4:3)"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={isOptimizingMain}
                              onChange={handleUploadMainImage}
                              className="sr-only"
                            />
                          </label>
                          {form.imageUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, imageUrl: "" }))
                              }
                              className="inline-flex items-center gap-1 rounded-sm border border-[#B8432E]/35 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#B8432E] transition-colors hover:bg-[#B8432E]/10"
                            >
                              <Trash2
                                className="h-3.5 w-3.5"
                                strokeWidth={1.5}
                              />
                              <span>Xóa ảnh chính</span>
                            </button>
                          )}
                        </div>

                        <input
                          type="text"
                          value={
                            form.imageUrl.startsWith("data:")
                              ? ""
                              : form.imageUrl
                          }
                          onChange={(e) =>
                            setForm({ ...form, imageUrl: e.target.value })
                          }
                          placeholder={
                            form.imageUrl.startsWith("data:")
                              ? "Đang dùng ảnh đã tự cắt & tối ưu từ máy (hoặc dán URL mới để thay)"
                              : "Hoặc dán đường dẫn ảnh (/images/... hoặc https://...)"
                          }
                          className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:outline-none"
                        />

                        <div className="flex flex-wrap gap-1.5">
                          {BUILTIN_IMAGES.map((img) => (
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

                  {/* Multi-Image Gallery Manager with Auto-Crop & 1-Click Delete */}
                  <div className="sm:col-span-2 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <label className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
                        Thư viện ảnh phụ ({(form.gallery ?? []).length} ảnh)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#141413] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#2A2927] active:scale-[0.97]">
                          <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>
                            {isOptimizingGallery
                              ? "Đang tối ưu..."
                              : "Tải nhiều ảnh từ máy"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            disabled={isOptimizingGallery}
                            onChange={handleUploadGalleryImages}
                            className="sr-only"
                          />
                        </label>
                        {(form.gallery ?? []).length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, gallery: [] }))
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-[#B8432E]/35 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#B8432E] transition-colors hover:bg-[#B8432E]/10"
                          >
                            <Trash2
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                            <span>Xóa tất cả</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Add Gallery Image by URL */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={galleryUrlInput}
                        onChange={(e) => setGalleryUrlInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddGalleryUrl();
                          }
                        }}
                        placeholder="Hoặc dán URL ảnh phụ (https://...) rồi nhấn Thêm"
                        className="flex-1 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddGalleryUrl}
                        className="rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6]"
                      >
                        + Thêm URL
                      </button>
                    </div>

                    {/* Gallery Thumbnails Grid with Delete & Set Main buttons */}
                    {(form.gallery ?? []).length === 0 ? (
                      <p className="mt-3 font-mono text-[11px] text-[#8A857C]">
                        Chưa có ảnh phụ. Tải ảnh từ máy (tự động cắt tỉ lệ 4:3
                        và nén nhẹ) hoặc dán đường dẫn URL ở trên.
                      </p>
                    ) : (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {(form.gallery ?? []).map((url, idx) => (
                          <div
                            key={`${idx}-${url.slice(0, 32)}`}
                            className="group relative overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden">
                              <img
                                src={url}
                                alt={`Gallery ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveGalleryIndex(idx)}
                              title="Xóa ảnh này"
                              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-sm bg-[#141413]/85 text-[#FAF9F6] transition-colors hover:bg-[#B8432E]"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handlePromoteGalleryToMain(idx)}
                              className="w-full border-t border-[#D5CFC4] bg-[#FAF9F6] px-2 py-1 text-center font-mono text-[10px] text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413]"
                            >
                              Đặt làm ảnh chính
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Mô tả chi tiết sản phẩm (Hỗ trợ mô tả dài nhiều đoạn —
                      xuống dòng để tách đoạn)
                    </label>
                    <textarea
                      rows={5}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Description (English — tùy chọn)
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

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Độ ẩm (Moisture)
                    </label>
                    <input
                      type="text"
                      value={form.specs?.moisture ?? ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          specs: { ...form.specs, moisture: e.target.value },
                        })
                      }
                      className={`${INPUT_CLASS} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Mã HS Code
                    </label>
                    <input
                      type="text"
                      value={form.specs?.hsCode ?? ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          specs: { ...form.specs, hsCode: e.target.value },
                        })
                      }
                      placeholder="VD: 0901.11"
                      className={`${INPUT_CLASS} font-mono tabular-nums`}
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-4 py-3">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="h-4 w-4 rounded-sm accent-[#B8432E]"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#141413]">
                      Hiển thị ở mục Sản phẩm Nổi bật (Đầu trang)
                    </p>
                    <p className="text-xs text-[#5E5B54]">
                      Trưng bày sản phẩm này ngay dưới Hero Banner.
                    </p>
                  </div>
                </label>
              </form>

              <div className="border-t border-[#D5CFC4] bg-[#EAE6DF] px-6 py-4">
                {uploadError && (
                  <div className="mb-3 rounded-sm border border-[#B8432E]/40 bg-[#B8432E]/10 px-3 py-2 text-xs font-medium text-[#B8432E]">
                    {uploadError}
                  </div>
                )}
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    disabled={isSaving}
                    className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-[#5E5B54] transition-colors hover:border-[#141413] hover:text-[#141413] disabled:opacity-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSave()}
                    disabled={isOptimizingMain || isOptimizingGallery || isSaving}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#B8432E] px-5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97] disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" strokeWidth={1.5} />
                    <span>
                      {isOptimizingMain || isOptimizingGallery
                        ? "Đang tải ảnh lên Cloud..."
                        : isSaving
                        ? "Đang lưu lên web..."
                        : editingId
                        ? "Lưu & Đẩy lên web"
                        : "Tạo & Đẩy lên web"}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
