"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Camera,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Images,
  ArrowUp,
  ArrowDown,
  ArrowUpToLine,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { Product } from "@/types/site";
import { optimizeAndCropImage } from "@/lib/imageOptimizer";
import { MediaPickerModal } from "./MediaPickerModal";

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

const PLACEHOLDER_URLS = new Set(BUILTIN_IMAGES.map((i) => i.url));

type QuickFilter = "all" | "placeholder" | "custom" | "featured" | "missing";

const INPUT_CLASS =
  "w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none";

export function ProductManager() {
  const {
    config,
    addProduct,
    updateProduct,
    duplicateProduct,
    deleteProduct,
    reorderProduct,
  } = useSiteConfig();

  const defaultColId = config.collections[0]?.id ?? "";

  const makeEmptyForm = (): Omit<Product, "id"> => ({
    name: "",
    nameEn: "",
    collectionId: defaultColId,
    origin: "Vietnam",
    packagingSpec: "25kg PP/PE Bag or Export Master Carton",
    moq: "5 MT (LCL / 20ft FCL)",
    priceLabel: "FOB / CIF — Request Export Quote",
    imageUrl: "/images/prod-coconut.jpg",
    gallery: [],
    description: "",
    descriptionEn: "",
    featured: false,
    specs: {
      moisture: "Export Standard",
      shelfLife: "12–24 months",
      hsCode: "",
      portOfLoading: "Cat Lai Port, HCMC",
    },
  });

  const [search, setSearch] = useState("");
  const [colFilter, setColFilter] = useState<string>("all");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(makeEmptyForm);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");

  // Upload & quick-swap states
  const [isOptimizingMain, setIsOptimizingMain] = useState(false);
  const [galleryProgress, setGalleryProgress] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [optimizeNote, setOptimizeNote] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [draggingZone, setDraggingZone] = useState<"main" | "gallery" | null>(
    null
  );

  // 1-click inline row quick-photo upload
  const [quickUploadingId, setQuickUploadingId] = useState<string | null>(null);
  const [quickDoneId, setQuickDoneId] = useState<string | null>(null);
  const [rowToast, setRowToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Reusable Cloud Media Picker modal
  const [mediaPickerMode, setMediaPickerMode] = useState<
    "main" | "gallery" | null
  >(null);

  // Count how many products share each imageUrl to detect temporary studio fallbacks
  const imageUrlCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of config.products) {
      if (!p.imageUrl) continue;
      map.set(p.imageUrl, (map.get(p.imageUrl) ?? 0) + 1);
    }
    return map;
  }, [config.products]);

  const isPlaceholderPhoto = (p: Product) => {
    if (!p.imageUrl) return false;
    return (
      PLACEHOLDER_URLS.has(p.imageUrl) &&
      (imageUrlCounts.get(p.imageUrl) ?? 0) > 1
    );
  };

  const filterCounts = useMemo(() => {
    let placeholder = 0;
    let custom = 0;
    let featured = 0;
    let missing = 0;
    for (const p of config.products) {
      if (!p.imageUrl) missing++;
      else if (p.imageUrl.startsWith("/api/media/")) custom++;
      if (isPlaceholderPhoto(p)) placeholder++;
      if (p.featured) featured++;
    }
    return {
      all: config.products.length,
      placeholder,
      custom,
      featured,
      missing,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.products, imageUrlCounts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return config.products.filter((p) => {
      if (colFilter !== "all" && p.collectionId !== colFilter) return false;
      if (quickFilter === "placeholder" && !isPlaceholderPhoto(p)) return false;
      if (
        quickFilter === "custom" &&
        !p.imageUrl?.startsWith("/api/media/") &&
        !(p.gallery ?? []).some((u) => u.startsWith("/api/media/"))
      ) {
        return false;
      }
      if (quickFilter === "featured" && !p.featured) return false;
      if (quickFilter === "missing" && Boolean(p.imageUrl?.trim())) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
        p.origin.toLowerCase().includes(q)
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.products, search, colFilter, quickFilter, imageUrlCounts]);

  // Ctrl+V / Cmd+V paste image directly inside open modal!
  useEffect(() => {
    if (!modalOpen || mediaPickerMode) return;
    const onPaste = (e: ClipboardEvent) => {
      const items = Array.from(e.clipboardData?.items ?? []);
      const files = items
        .filter((item) => item.type.startsWith("image/"))
        .map((item) => item.getAsFile())
        .filter((f): f is File => Boolean(f));
      if (files.length === 0) return;
      e.preventDefault();
      if (!form.imageUrl || PLACEHOLDER_URLS.has(form.imageUrl)) {
        void processMainFile(files[0]);
        if (files.length > 1) {
          void processGalleryFiles(files.slice(1));
        }
      } else {
        void processGalleryFiles(files);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen, mediaPickerMode, form.imageUrl, fitMode]);

  const showRowToast = (type: "success" | "error", text: string) => {
    setRowToast({ type, text });
    if (type === "success") {
      setTimeout(() => setRowToast(null), 4000);
    }
  };

  /**
   * 1-TAP QUICK PHOTO SWAP directly from the product list (Desktop & Mobile)!
   */
  const handleQuickSwapPhoto = async (product: Product, file?: File) => {
    if (!file || quickUploadingId) return;
    setQuickUploadingId(product.id);
    setRowToast(null);
    try {
      const result = await optimizeAndCropImage(file, {
        targetWidth: 900,
        targetHeight: 675,
        quality: 0.78,
        folder: "products",
        fitMode: "cover",
      });
      const res = await updateProduct(product.id, { imageUrl: result.url });
      if (res.ok) {
        setQuickDoneId(product.id);
        setTimeout(() => setQuickDoneId(null), 2200);
        showRowToast(
          "success",
          `Đã đổi ảnh "${product.name}" & đẩy lên web (${result.originalSizeKB}KB → ${result.optimizedSizeKB}KB)`
        );
      } else {
        showRowToast("error", res.error || "Lưu ảnh mới thất bại.");
      }
    } catch (err) {
      showRowToast(
        "error",
        err instanceof Error ? err.message : "Không thể tải ảnh lên máy chủ."
      );
    } finally {
      setQuickUploadingId(null);
    }
  };

  const processMainFile = async (file: File) => {
    setIsOptimizingMain(true);
    setUploadError(null);
    try {
      const result = await optimizeAndCropImage(file, {
        targetWidth: 900,
        targetHeight: 675,
        quality: 0.78,
        folder: "products",
        fitMode,
      });
      setForm((prev) => ({ ...prev, imageUrl: result.url }));
      setOptimizeNote(
        result.deduplicated
          ? `Ảnh chính: dùng lại ảnh có sẵn trên Cloud (0 KB thêm)`
          : `Ảnh chính đã lên Cloud • ${result.originalSizeKB}KB → ${result.optimizedSizeKB}KB`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : "Không thể tải ảnh lên máy chủ. Vui lòng thử file JPG/PNG/WebP."
      );
    } finally {
      setIsOptimizingMain(false);
    }
  };

  const processGalleryFiles = async (files: File[]) => {
    const imgs = files.filter((f) => f.type.startsWith("image/"));
    if (imgs.length === 0) return;
    setUploadError(null);
    try {
      const addedUrls: string[] = [];
      let totalOrig = 0;
      let totalOpt = 0;
      for (let i = 0; i < imgs.length; i++) {
        setGalleryProgress(`Đang tải ảnh ${i + 1}/${imgs.length}...`);
        const res = await optimizeAndCropImage(imgs[i], {
          targetWidth: 900,
          targetHeight: 675,
          quality: 0.76,
          folder: "products",
          fitMode,
        });
        addedUrls.push(res.url);
        totalOrig += res.originalSizeKB;
        totalOpt += res.optimizedSizeKB;
      }
      setForm((prev) => ({
        ...prev,
        gallery: [...(prev.gallery ?? []), ...addedUrls],
      }));
      setOptimizeNote(
        `Đã tải ${addedUrls.length} ảnh phụ lên Cloud • ${totalOrig}KB → ${totalOpt}KB`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : "Có lỗi khi tải ảnh phụ lên máy chủ. Vui lòng thử lại."
      );
    } finally {
      setGalleryProgress(null);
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

  const handleMoveGallery = (idx: number, dir: -1 | 1) => {
    setForm((prev) => {
      const arr = [...(prev.gallery ?? [])];
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return prev;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return { ...prev, gallery: arr };
    });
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

  const openCreate = () => {
    setEditingId(null);
    setForm(makeEmptyForm());
    setGalleryUrlInput("");
    setOptimizeNote(null);
    setUploadError(null);
    setFitMode("cover");
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setGalleryUrlInput("");
    setOptimizeNote(null);
    setUploadError(null);
    setFitMode("cover");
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
    if (isOptimizingMain || Boolean(galleryProgress) || isSaving) return;
    if (!form.name.trim()) {
      setUploadError("Vui lòng nhập tên sản phẩm trước khi lưu.");
      return;
    }
    setIsSaving(true);
    setUploadError(null);
    try {
      const payload = {
        ...form,
        nameEn: form.nameEn?.trim() || form.name.trim(),
        descriptionEn: form.descriptionEn?.trim() || form.description.trim(),
      };
      const res = editingId
        ? await updateProduct(editingId, payload)
        : await addProduct(payload);
      if (res.ok) {
        setModalOpen(false);
        showRowToast(
          "success",
          editingId
            ? `Đã lưu "${payload.name}" & xuất bản ra web chính!`
            : `Đã tạo sản phẩm "${payload.name}" & xuất bản ra web chính!`
        );
      } else {
        setUploadError(
          res.error || "Lưu lên máy chủ thất bại. Vui lòng thử lại."
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (p: Product) => {
    if (window.confirm(`Xóa sản phẩm "${p.name}" khỏi danh mục xuất khẩu?`)) {
      const res = await deleteProduct(p.id);
      if (res.ok) {
        showRowToast("success", `Đã xóa sản phẩm "${p.name}".`);
      } else if (res.error) {
        showRowToast("error", res.error);
      }
    }
  };

  const handleMoveProduct = async (
    product: Product,
    action: "top" | "up" | "down"
  ) => {
    const res = await reorderProduct(product.id, action, {
      collectionId: colFilter,
      onlyFeatured: quickFilter === "featured",
    });
    if (res.ok) {
      if (action === "top") {
        showRowToast(
          "success",
          `Đã đưa "${product.name}" lên vị trí đầu tiên & cập nhật ra web chính!`
        );
      }
    } else if (res.error) {
      showRowToast("error", res.error);
    }
  };

  const isUploadingAny = isOptimizingMain || Boolean(galleryProgress);

  return (
    <div className="space-y-4">
      {/* Row-level quick status toast */}
      {rowToast && (
        <div
          className={`flex items-center justify-between gap-2 rounded-sm border px-4 py-2.5 text-xs font-medium ${
            rowToast.type === "success"
              ? "border-[#2C4035]/30 bg-[#2C4035]/10 text-[#2C4035]"
              : "border-[#B8432E]/35 bg-[#B8432E]/10 text-[#B8432E]"
          }`}
        >
          <span>{rowToast.text}</span>
          <button
            type="button"
            onClick={() => setRowToast(null)}
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Toolbar & Smart Filter Chips */}
      <div className="space-y-3 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A857C]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm sản phẩm, xuất xứ..."
                className="w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] py-2 pl-9 pr-3 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none"
              />
            </div>
            <select
              value={colFilter}
              onChange={(e) => setColFilter(e.target.value)}
              className="w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-3 py-2 text-sm font-medium text-[#141413] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none sm:w-auto"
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

        {/* Smart Quick Filter Chips + Quick Tip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE6DF] pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: `Tất cả (${filterCounts.all})` },
                {
                  id: "placeholder",
                  label: `Ảnh tạm cần thay (${filterCounts.placeholder})`,
                  accent: filterCounts.placeholder > 0,
                },
                { id: "custom", label: `Ảnh tự tải (${filterCounts.custom})` },
                { id: "featured", label: `Nổi bật (${filterCounts.featured})` },
                ...(filterCounts.missing > 0
                  ? [
                      {
                        id: "missing" as QuickFilter,
                        label: `Thiếu ảnh (${filterCounts.missing})`,
                        accent: true,
                      },
                    ]
                  : []),
              ] as { id: QuickFilter; label: string; accent?: boolean }[]
            ).map((chip) => {
              const active = quickFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setQuickFilter(chip.id)}
                  className={`rounded-sm px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-[#141413] text-[#FAF9F6]"
                      : chip.accent
                      ? "border border-[#B8432E]/35 bg-[#B8432E]/8 text-[#B8432E] hover:bg-[#B8432E]/15"
                      : "border border-[#D5CFC4] bg-[#F3F1EC] text-[#5E5B54] hover:text-[#141413]"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
          <p className="flex items-center gap-1 font-mono text-[10px] text-[#5E5B54]">
            <Camera className="h-3 w-3 text-[#B8432E]" strokeWidth={1.5} />
            <span>
              Mẹo: Chạm ảnh để đổi nhanh • Bấm ★ chọn Nổi bật • Bấm ↑/⤒ để đưa lên đầu bộ sưu tập
            </span>
          </p>
        </div>
      </div>

      {/* MOBILE CARD LIST (zero horizontal scrolling on iPhone!) */}
      <div className="space-y-2.5 md:hidden">
        {filtered.length === 0 ? (
          <div className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-5 py-10 text-center text-sm text-[#5E5B54]">
            Không có sản phẩm nào phù hợp bộ lọc.
          </div>
        ) : (
          filtered.map((p, idx) => {
            const uploadingThis = quickUploadingId === p.id;
            const doneThis = quickDoneId === p.id;
            const needsPhoto = isPlaceholderPhoto(p);
            const extraCount = p.gallery?.length ?? 0;

            return (
              <div
                key={p.id}
                className="flex gap-3 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-3"
              >
                {/* 1-tap Quick Swap Thumbnail */}
                <label className="relative h-20 w-24 shrink-0 cursor-pointer overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#EAE6DF]">
                  <img
                    src={p.imageUrl || "/images/prod-coconut.jpg"}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-0.5 text-[9px] font-semibold text-white ${
                      doneThis
                        ? "bg-[#2C4035]"
                        : uploadingThis
                        ? "bg-[#B8432E]"
                        : "bg-[#141413]/75"
                    }`}
                  >
                    {uploadingThis ? (
                      <>
                        <Loader2 className="h-2.5 w-2.5 animate-spin" />
                        <span>Đang tải</span>
                      </>
                    ) : doneThis ? (
                      <>
                        <Check className="h-2.5 w-2.5" />
                        <span>Đã lên web</span>
                      </>
                    ) : (
                      <>
                        <Camera className="h-2.5 w-2.5" />
                        <span>Đổi ảnh</span>
                      </>
                    )}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={Boolean(quickUploadingId)}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = "";
                      void handleQuickSwapPhoto(p, f);
                    }}
                    className="sr-only"
                  />
                </label>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#141413]">
                        {p.name}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          void updateProduct(p.id, { featured: !p.featured })
                        }
                        className={`shrink-0 p-1 ${
                          p.featured ? "text-[#B8432E]" : "text-[#8A857C]"
                        }`}
                        aria-label="Nổi bật"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            p.featured ? "fill-[#B8432E]" : ""
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1">
                      <span className="rounded-sm bg-[#F3F1EC] px-1.5 py-0.5 text-[10px] font-medium text-[#5E5B54]">
                        {getColName(p.collectionId)}
                      </span>
                      {needsPhoto && (
                        <span className="rounded-sm bg-[#B8432E]/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#B8432E]">
                          Ảnh tạm
                        </span>
                      )}
                      {extraCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-sm bg-[#2C4035]/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#2C4035]">
                          <Images className="h-2.5 w-2.5" />+{extraCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => void handleMoveProduct(p, "top")}
                        title="Đưa lên đầu"
                        className="inline-flex items-center gap-0.5 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-1.5 py-1 text-[10px] font-medium text-[#141413] disabled:opacity-30"
                      >
                        <ArrowUpToLine className="h-3 w-3" />
                        <span>Đầu</span>
                      </button>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => void handleMoveProduct(p, "up")}
                        title="Lên 1 bậc"
                        className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-1 text-[#141413] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === filtered.length - 1}
                        onClick={() => void handleMoveProduct(p, "down")}
                        title="Xuống 1 bậc"
                        className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-1 text-[#141413] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="inline-flex items-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium text-[#141413]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Sửa</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(p)}
                        className="rounded-sm border border-[#B8432E]/30 p-1 text-[#B8432E]"
                        aria-label="Xóa"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D5CFC4] bg-[#EAE6DF] font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
              <tr>
                <th className="px-5 py-3.5">Sản phẩm (Nhấn ảnh để đổi nhanh)</th>
                <th className="px-4 py-3.5">Bộ sưu tập</th>
                <th className="px-4 py-3.5">Xuất xứ</th>
                <th className="px-4 py-3.5">MOQ &amp; Đóng gói</th>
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
                filtered.map((p, idx) => {
                  const uploadingThis = quickUploadingId === p.id;
                  const doneThis = quickDoneId === p.id;
                  const needsPhoto = isPlaceholderPhoto(p);
                  const extraCount = p.gallery?.length ?? 0;

                  return (
                    <tr
                      key={p.id}
                      className="transition-colors hover:bg-[#F3F1EC]"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3.5">
                          <label
                            title="Bấm để đổi ảnh chính ngay (tự cắt 4:3 & đẩy lên web)"
                            className="group relative h-14 w-[74px] shrink-0 cursor-pointer overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#EAE6DF]"
                          >
                            <img
                              src={p.imageUrl || "/images/prod-coconut.jpg"}
                              alt={p.name}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            <span
                              className={`absolute inset-0 flex flex-col items-center justify-center gap-0.5 text-[9px] font-semibold text-white transition-opacity ${
                                uploadingThis
                                  ? "bg-[#B8432E]/85 opacity-100"
                                  : doneThis
                                  ? "bg-[#2C4035]/90 opacity-100"
                                  : "bg-[#141413]/70 opacity-0 group-hover:opacity-100"
                              }`}
                            >
                              {uploadingThis ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : doneThis ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <>
                                  <Camera className="h-3.5 w-3.5" />
                                  <span>Đổi ảnh</span>
                                </>
                              )}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={Boolean(quickUploadingId)}
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                e.target.value = "";
                                void handleQuickSwapPhoto(p, f);
                              }}
                              className="sr-only"
                            />
                          </label>

                          <div className="min-w-0 max-w-xs">
                            <p className="truncate font-medium text-[#141413]">
                              {p.name}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                              {needsPhoto && (
                                <span className="rounded-sm bg-[#B8432E]/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#B8432E]">
                                  Ảnh tạm
                                </span>
                              )}
                              {p.imageUrl?.startsWith("/api/media/") && (
                                <span className="rounded-sm bg-[#2C4035]/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#2C4035]">
                                  Cloud
                                </span>
                              )}
                              {extraCount > 0 && (
                                <span className="font-mono text-[10px] text-[#5E5B54]">
                                  +{extraCount} ảnh phụ
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 text-xs font-medium text-[#141413]">
                          {getColName(p.collectionId)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-[#5E5B54]">
                        {p.origin}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-mono text-xs font-medium text-[#2C4035] tabular-nums">
                          {p.moq}
                        </p>
                        <p className="max-w-[200px] truncate text-[11px] text-[#5E5B54]">
                          {p.packagingSpec}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            void updateProduct(p.id, { featured: !p.featured })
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
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-0.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => void handleMoveProduct(p, "top")}
                            title="Đưa lên đầu bộ sưu tập / mục Nổi bật"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#2C4035] disabled:opacity-25"
                          >
                            <ArrowUpToLine className="h-3.5 w-3.5" strokeWidth={1.7} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => void handleMoveProduct(p, "up")}
                            title="Lên 1 vị trí"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413] disabled:opacity-25"
                          >
                            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.7} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === filtered.length - 1}
                            onClick={() => void handleMoveProduct(p, "down")}
                            title="Xuống 1 vị trí"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413] disabled:opacity-25"
                          >
                            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.7} />
                          </button>
                          <span className="mx-1 h-4 w-[1px] bg-[#D5CFC4]" />
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            title="Chỉnh sửa & quản lý ảnh"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413]"
                          >
                            <Pencil className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void duplicateProduct(p.id)}
                            title="Nhân bản"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#EAE6DF] hover:text-[#141413]"
                          >
                            <Copy className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(p)}
                            title="Xóa"
                            className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal (max-h-[92dvh] for iOS Safari bottom bar safety) */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSaving && setModalOpen(false)}
              className="absolute inset-0 bg-[#141413]/55"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
            >
              <div className="flex items-center justify-between border-b border-[#D5CFC4] bg-[#EAE6DF] px-4 py-3.5 sm:px-6">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#141413]">
                    {editingId
                      ? "Chỉnh sửa Sản phẩm"
                      : "Thêm Sản phẩm Xuất khẩu"}
                  </h3>
                  <p className="hidden text-[11px] text-[#5E5B54] sm:block">
                    Hỗ trợ kéo thả ảnh, chọn nhiều ảnh, hoặc dán ảnh trực tiếp
                    (Ctrl+V / Cmd+V)
                  </p>
                </div>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setModalOpen(false)}
                  className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#D5CFC4]/50 hover:text-[#141413]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <form
                id="product-crud-form"
                onSubmit={(e) => void handleSave(e)}
                className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Main Product Image Studio (Put near top for fast access on mobile!) */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDraggingZone("main");
                    }}
                    onDragLeave={() => setDraggingZone(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDraggingZone(null);
                      const f = e.dataTransfer.files?.[0];
                      if (f) void processMainFile(f);
                    }}
                    className={`sm:col-span-2 rounded-sm border p-4 transition-colors ${
                      draggingZone === "main"
                        ? "border-2 border-dashed border-[#B8432E] bg-[#B8432E]/5"
                        : "border-[#D5CFC4] bg-[#F3F1EC]"
                    }`}
                  >
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
                        <ImageIcon
                          className="h-3.5 w-3.5 text-[#8A857C]"
                          strokeWidth={1.5}
                        />
                        <span>Ảnh đại diện chính (Cloud)</span>
                      </label>

                      {/* Crop mode toggle: Cover vs Contain */}
                      <div className="inline-flex overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] text-[10px] font-medium">
                        <button
                          type="button"
                          onClick={() => setFitMode("cover")}
                          className={`px-2 py-1 ${
                            fitMode === "cover"
                              ? "bg-[#141413] text-[#FAF9F6]"
                              : "text-[#5E5B54] hover:text-[#141413]"
                          }`}
                        >
                          Cắt đầy 4:3
                        </button>
                        <button
                          type="button"
                          onClick={() => setFitMode("contain")}
                          className={`px-2 py-1 ${
                            fitMode === "contain"
                              ? "bg-[#141413] text-[#FAF9F6]"
                              : "text-[#5E5B54] hover:text-[#141413]"
                          }`}
                        >
                          Giữ nguyên khung
                        </button>
                      </div>
                    </div>

                    {optimizeNote && (
                      <div className="mb-2.5 inline-flex items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2.5 py-1 font-mono text-[10px] text-[#2C4035]">
                        <Check className="h-3 w-3 shrink-0" strokeWidth={1.5} />
                        <span>{optimizeNote}</span>
                      </div>
                    )}

                    <div className="flex flex-col gap-3.5 sm:flex-row">
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] sm:w-40">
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
                              className="mb-1 h-5 w-5 opacity-60"
                              strokeWidth={1.5}
                            />
                            <span>Kéo ảnh vào đây</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#B8432E] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97]">
                            {isOptimizingMain ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                            )}
                            <span>
                              {isOptimizingMain
                                ? "Đang tải lên Cloud..."
                                : "Tải ảnh từ máy"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={isOptimizingMain}
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                e.target.value = "";
                                if (f) void processMainFile(f);
                              }}
                              className="sr-only"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setMediaPickerMode("main")}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-[#141413] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF9F6]"
                          >
                            <FolderOpen
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                            <span>Chọn từ Kho ảnh</span>
                          </button>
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
                          placeholder="Hoặc dán đường dẫn URL ảnh (https://...)"
                          className="w-full rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-1.5 text-xs text-[#141413] placeholder:text-[#8A857C] focus:border-[#B8432E] focus:outline-none"
                        />

                        <div className="flex flex-wrap gap-1">
                          {BUILTIN_IMAGES.map((img) => (
                            <button
                              key={img.url}
                              type="button"
                              onClick={() =>
                                setForm({ ...form, imageUrl: img.url })
                              }
                              className="rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#5E5B54] transition-colors hover:border-[#B8432E] hover:text-[#141413]"
                            >
                              {img.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Multi-Image Gallery Manager with Drag-Drop, Reorder & Cloud Picker */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDraggingZone("gallery");
                    }}
                    onDragLeave={() => setDraggingZone(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDraggingZone(null);
                      const files = Array.from(e.dataTransfer.files ?? []);
                      void processGalleryFiles(files);
                    }}
                    className={`sm:col-span-2 rounded-sm border p-4 transition-colors ${
                      draggingZone === "gallery"
                        ? "border-2 border-dashed border-[#B8432E] bg-[#B8432E]/5"
                        : "border-[#D5CFC4] bg-[#F3F1EC]"
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <label className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
                        Thư viện ảnh phụ ({(form.gallery ?? []).length} ảnh)
                      </label>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#141413] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#2A2927] active:scale-[0.97]">
                          {galleryProgress ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                          )}
                          <span>
                            {galleryProgress ?? "Tải nhiều ảnh"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            disabled={Boolean(galleryProgress)}
                            onChange={(e) => {
                              const files = Array.from(e.target.files ?? []);
                              e.target.value = "";
                              void processGalleryFiles(files);
                            }}
                            className="sr-only"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setMediaPickerMode("gallery")}
                          className="inline-flex items-center gap-1 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#141413] hover:border-[#141413]"
                        >
                          <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Từ Kho ảnh</span>
                        </button>
                        {(form.gallery ?? []).length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, gallery: [] }))
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-[#B8432E]/35 bg-[#FAF9F6] px-2 py-1.5 text-xs font-medium text-[#B8432E] hover:bg-[#B8432E]/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>Xóa hết</span>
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
                        className="rounded-sm border border-[#D5CFC4] bg-[#EAE6DF] px-3 py-1.5 text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6]"
                      >
                        + Thêm
                      </button>
                    </div>

                    {(form.gallery ?? []).length === 0 ? (
                      <p className="mt-3 text-center font-mono text-[11px] text-[#8A857C]">
                        Chưa có ảnh phụ — kéo thả nhiều ảnh vào đây hoặc bấm
                        &ldquo;Tải nhiều ảnh&rdquo;.
                      </p>
                    ) : (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {(form.gallery ?? []).map((url, idx) => (
                          <div
                            key={`${idx}-${url.slice(0, 32)}`}
                            className="relative overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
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
                              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-sm bg-[#141413]/85 text-[#FAF9F6] hover:bg-[#B8432E]"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                            <div className="flex items-center border-t border-[#D5CFC4] bg-[#FAF9F6]">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMoveGallery(idx, -1)}
                                title="Chuyển sang trái"
                                className="p-1 text-[#5E5B54] hover:bg-[#EAE6DF] disabled:opacity-30"
                              >
                                <ChevronLeft className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handlePromoteGalleryToMain(idx)}
                                className="flex-1 truncate px-1 py-1 text-center font-mono text-[9.5px] text-[#5E5B54] hover:bg-[#EAE6DF] hover:text-[#141413]"
                              >
                                Đặt chính
                              </button>
                              <button
                                type="button"
                                disabled={idx === (form.gallery?.length ?? 1) - 1}
                                onClick={() => handleMoveGallery(idx, 1)}
                                title="Chuyển sang phải"
                                className="p-1 text-[#5E5B54] hover:bg-[#EAE6DF] disabled:opacity-30"
                              >
                                <ChevronRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Info Fields */}
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Tên sản phẩm *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="VD: Sacha Inchi Oil"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Product Name (English — tự lấy theo tên trên nếu để trống)
                    </label>
                    <input
                      type="text"
                      value={form.nameEn}
                      onChange={(e) =>
                        setForm({ ...form, nameEn: e.target.value })
                      }
                      placeholder="e.g. Cold-Pressed Sacha Inchi Oil"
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

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Mô tả chi tiết sản phẩm (xuống dòng để tách đoạn)
                    </label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#5E5B54]">
                      Description (English — hiển thị mặc định trên web quốc tế)
                    </label>
                    <textarea
                      rows={3}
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
                      placeholder="VD: 1515.90"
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

              <div className="border-t border-[#D5CFC4] bg-[#EAE6DF] px-4 py-3.5 sm:px-6">
                {uploadError && (
                  <div className="mb-2.5 rounded-sm border border-[#B8432E]/40 bg-[#B8432E]/10 px-3 py-2 text-xs font-medium text-[#B8432E]">
                    {uploadError}
                  </div>
                )}
                <div className="flex items-center justify-end gap-2.5">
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
                    disabled={isUploadingAny || isSaving}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#B8432E] px-5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97] disabled:opacity-60"
                  >
                    {isUploadingAny || isSaving ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4" strokeWidth={1.5} />
                    )}
                    <span>
                      {isOptimizingMain
                        ? "Đang tải ảnh chính..."
                        : galleryProgress
                        ? galleryProgress
                        : isSaving
                        ? "Đang đẩy lên web..."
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

      {/* Shared Cloud Media Picker */}
      <MediaPickerModal
        open={mediaPickerMode !== null}
        onClose={() => setMediaPickerMode(null)}
        multiple={mediaPickerMode === "gallery"}
        folder="products"
        title={
          mediaPickerMode === "gallery"
            ? "Chọn nhiều ảnh phụ từ Kho ảnh Cloud"
            : "Chọn ảnh đại diện chính từ Kho ảnh Cloud"
        }
        onSelect={(urls) => {
          if (mediaPickerMode === "main" && urls[0]) {
            setForm((prev) => ({ ...prev, imageUrl: urls[0] }));
            setOptimizeNote("Đã chọn ảnh chính từ Kho ảnh Cloud.");
          } else if (mediaPickerMode === "gallery" && urls.length > 0) {
            setForm((prev) => ({
              ...prev,
              gallery: Array.from(new Set([...(prev.gallery ?? []), ...urls])),
            }));
            setOptimizeNote(`Đã thêm ${urls.length} ảnh phụ từ Kho ảnh Cloud.`);
          }
        }}
      />
    </div>
  );
}
