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
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Product } from "@/types/site";

const BUILTIN_IMAGES = [
  { label: "Dừa", url: "/images/prod-coconut.jpg" },
  { label: "Thủ công Eco", url: "/images/prod-handicraft.jpg" },
  { label: "Cà phê", url: "/images/prod-coffee.jpg" },
  { label: "Tiêu đen", url: "/images/prod-pepper.jpg" },
  { label: "Hạt điều", url: "/images/prod-cashew.jpg" },
  { label: "Quế & Hồi", url: "/images/prod-cinnamon.jpg" },
  { label: "Trái cây sấy", url: "/images/prod-dried-fruit.jpg" },
  { label: "Gạo & Hữu cơ", url: "/images/prod-rice.jpg" },
  { label: "Chăn nuôi", url: "/images/prod-animal-feed.jpg" },
  { label: "Rong biển", url: "/images/prod-seaweed.jpg" },
  { label: "Thú cưng", url: "/images/prod-pet-chew.jpg" },
];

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
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingId) {
      updateProduct(editingId, form);
    } else {
      addProduct(form);
    }
    setModalOpen(false);
  };

  const handleDelete = (p: Product) => {
    if (window.confirm(`Xóa sản phẩm "${p.name}" khỏi danh mục xuất khẩu?`)) {
      deleteProduct(p.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm sản phẩm, xuất xứ..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={colFilter}
            onChange={(e) => setColFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 focus:border-emerald-600 focus:outline-none"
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
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm sản phẩm mới</span>
        </motion.button>
      </div>

      {/* Data Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Sản phẩm</th>
                <th className="px-4 py-3.5">Bộ sưu tập</th>
                <th className="px-4 py-3.5">Xuất xứ</th>
                <th className="px-4 py-3.5">MOQ & Đóng gói</th>
                <th className="px-4 py-3.5 text-center">Nổi bật đầu trang</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    Không có sản phẩm nào phù hợp. Nhấn &ldquo;Thêm sản phẩm
                    mới&rdquo; để tạo.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.imageUrl || "/images/prod-coffee.jpg"}
                          alt={p.name}
                          className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate font-semibold text-slate-900">
                            {p.name}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {p.priceLabel}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {getColName(p.collectionId)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-700">
                      {p.origin}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-semibold text-emerald-800">
                        {p.moq}
                      </p>
                      <p className="max-w-[200px] truncate text-[11px] text-slate-500">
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
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                          p.featured
                            ? "bg-amber-100 text-amber-600"
                            : "bg-slate-100 text-slate-400 hover:text-amber-500"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            p.featured ? "fill-amber-500" : ""
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          title="Chỉnh sửa"
                          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateProduct(p.id)}
                          title="Nhân bản"
                          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          title="Xóa"
                          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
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
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h3 className="text-base font-bold text-slate-900">
                  {editingId ? "Chỉnh sửa Sản phẩm" : "Thêm Sản phẩm Xuất khẩu"}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                id="product-crud-form"
                onSubmit={handleSave}
                className="flex-1 space-y-4 overflow-y-auto p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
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
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Product Name (English — tùy chọn)
                    </label>
                    <input
                      type="text"
                      value={form.nameEn}
                      onChange={(e) =>
                        setForm({ ...form, nameEn: e.target.value })
                      }
                      placeholder="e.g. Cau Dat Arabica Grade 1"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Thuộc Bộ Sưu Tập
                    </label>
                    <select
                      value={form.collectionId}
                      onChange={(e) =>
                        setForm({ ...form, collectionId: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    >
                      {config.collections.map((col) => (
                        <option key={col.id} value={col.id}>
                          {col.nameVi} ({col.nameEn})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Vùng trồng / Xuất xứ
                    </label>
                    <input
                      type="text"
                      value={form.origin}
                      onChange={(e) =>
                        setForm({ ...form, origin: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      MOQ (Đơn hàng tối thiểu)
                    </label>
                    <input
                      type="text"
                      value={form.moq}
                      onChange={(e) =>
                        setForm({ ...form, moq: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Nhãn giá / Điều kiện báo giá
                    </label>
                    <input
                      type="text"
                      value={form.priceLabel}
                      onChange={(e) =>
                        setForm({ ...form, priceLabel: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Quy cách đóng gói (Packaging Spec)
                    </label>
                    <input
                      type="text"
                      value={form.packagingSpec}
                      onChange={(e) =>
                        setForm({ ...form, packagingSpec: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                      <span>Ảnh đại diện chính (Main Image URL)</span>
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <img
                        src={form.imageUrl || "/images/prod-coffee.jpg"}
                        alt="Preview"
                        className="h-20 w-24 shrink-0 rounded-xl border border-slate-200 object-cover"
                      />
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={form.imageUrl}
                          onChange={(e) =>
                            setForm({ ...form, imageUrl: e.target.value })
                          }
                          placeholder="/images/prod-coffee.jpg hoặc https://..."
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {BUILTIN_IMAGES.map((img) => (
                            <button
                              key={img.url}
                              type="button"
                              onClick={() =>
                                setForm({ ...form, imageUrl: img.url })
                              }
                              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 hover:border-emerald-500 hover:text-emerald-700"
                            >
                              {img.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Multi-Image Gallery URLs */}
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Thư viện nhiều ảnh phụ (Mỗi dòng 1 đường dẫn ảnh URL)
                    </label>
                    <textarea
                      rows={3}
                      value={(form.gallery ?? []).join("\n")}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          gallery: e.target.value
                            .split("\n")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder={
                        "/images/prod-coffee.jpg\n/images/hero-agri.jpg\nhttps://..."
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 font-mono text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                    {(form.gallery ?? []).length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(form.gallery ?? []).map((url, idx) => (
                          <img
                            key={`${url}-${idx}`}
                            src={url}
                            alt={`Gallery ${idx + 1}`}
                            className="h-12 w-14 rounded-lg border border-slate-200 object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Mô tả chi tiết sản phẩm (Hỗ trợ mô tả dài nhiều đoạn — xuống dòng để tách đoạn)
                    </label>
                    <textarea
                      rows={5}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Description (English — tùy chọn)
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
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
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
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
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
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="h-4 w-4 rounded accent-emerald-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Hiển thị ở mục Sản phẩm Nổi bật (Đầu trang)
                    </p>
                    <p className="text-xs text-slate-500">
                      Trưng bày sản phẩm này ngay dưới Hero Banner.
                    </p>
                  </div>
                </label>
              </form>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  form="product-crud-form"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
                >
                  <Save className="h-4 w-4" />
                  <span>{editingId ? "Lưu thay đổi" : "Tạo sản phẩm"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
