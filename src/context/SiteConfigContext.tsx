"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AboutConfig,
  BrandConfig,
  CartItem,
  Collection,
  Locale,
  Product,
  RfqInquiry,
  RfqStatus,
  SectionVisibility,
  SiteConfig,
  SocialLinks,
  ThemeConfig,
  ThemePresetId,
} from "@/types/site";
import { DEFAULT_SITE_CONFIG, THEME_PRESETS } from "@/data/defaults";
import { deriveSurfaceAndText, hexToRgbString, isDarkHex } from "@/lib/color";
import {
  deleteCmsConfig,
  loadCmsConfig,
  saveCmsConfig,
  subscribeCmsSync,
} from "@/lib/cmsStorage";
import {
  AdminAuthExpiredError,
  uploadDataUrlToCloud,
} from "@/lib/imageOptimizer";

const STORAGE_KEY = "si_export_cms_v25";
const BLOCKED_BLOB_HOST = "ttabee4msepufse0.public.blob.vercel-storage.com";
const CART_KEY = "si_export_cart_v6";
const LOCALE_KEY = "si_export_locale_v7";

interface SubmitRfqPayload {
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  destinationPort: string;
  incoterms: string;
  message: string;
}

export interface PublishResult {
  ok: boolean;
  error?: string;
  publishedAt?: string;
}

interface SiteConfigContextValue {
  config: SiteConfig;
  hydrated: boolean;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  // Theme, Brand, About & Sections
  updateTheme: (partial: Partial<ThemeConfig>) => void;
  applyThemePreset: (presetId: Exclude<ThemePresetId, "custom">) => void;
  updateBrand: (partial: Partial<BrandConfig>) => void;
  updateSocials: (partial: Partial<SocialLinks>) => void;
  updateAbout: (partial: Partial<AboutConfig>) => void;
  updateSections: (partial: Partial<SectionVisibility>) => void;
  updateLogisticsImage: (index: number, imageUrl: string) => void;
  updateNewsImage: (index: number, imageUrl: string) => void;
  resetAllConfig: () => Promise<PublishResult>;
  publishChanges: (overrideConfig?: SiteConfig) => Promise<PublishResult>;
  refreshFromCloud: () => Promise<void>;
  lastPublishedAt: string | null;
  isPublishing: boolean;
  hasUnsavedChanges: boolean;
  lastSyncError: string | null;
  sessionExpired: boolean;
  clearSyncError: () => void;
  applyRestoredConfig: (restored: SiteConfig) => void;
  // Collections CRUD
  addCollection: (col: Omit<Collection, "id">) => Promise<PublishResult>;
  updateCollection: (
    id: string,
    updates: Partial<Collection>
  ) => Promise<PublishResult>;
  deleteCollection: (id: string) => Promise<PublishResult>;
  reorderCollection: (
    id: string,
    action: "top" | "up" | "down"
  ) => Promise<PublishResult>;
  // Products CRUD
  addProduct: (product: Omit<Product, "id">) => Promise<PublishResult>;
  updateProduct: (
    id: string,
    updates: Partial<Product>
  ) => Promise<PublishResult>;
  duplicateProduct: (id: string) => Promise<PublishResult>;
  deleteProduct: (id: string) => Promise<PublishResult>;
  reorderProduct: (
    id: string,
    action: "top" | "up" | "down",
    scope?: { collectionId?: string; onlyFeatured?: boolean }
  ) => Promise<PublishResult>;
  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: string) => void;
  updateCartItem: (productId: string, quantity: string, note?: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  // RFQ Inbox
  submitRfq: (payload: SubmitRfqPayload) => string;
  updateInquiryStatus: (id: string, status: RfqStatus) => void;
  deleteInquiry: (id: string) => void;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

function applyCssVariables(theme: ThemeConfig) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const derived = deriveSurfaceAndText(theme.backgroundColor);
  const cardHex = theme.cardColor || derived.cardColor;
  const textHex = theme.textColor || derived.textColor;
  const mutedHex = derived.mutedColor;
  const primaryFg = isDarkHex(theme.primaryColor) ? "#FFFFFF" : "#111614";
  const accentFg = isDarkHex(theme.accentColor) ? "#FFFFFF" : "#111614";

  root.style.setProperty("--bg-canvas", theme.backgroundColor);
  root.style.setProperty("--bg-surface", derived.surfaceColor);
  root.style.setProperty("--bg-card", cardHex);
  root.style.setProperty("--border-hairline", derived.hairlineColor);
  root.style.setProperty("--ink-primary", textHex);
  root.style.setProperty("--ink-secondary", mutedHex);
  root.style.setProperty("--accent-primary", theme.accentColor);
  root.style.setProperty("--status-organic", theme.primaryColor);

  root.style.setProperty("--bg", theme.backgroundColor);
  root.style.setProperty("--bg-rgb", hexToRgbString(theme.backgroundColor));
  root.style.setProperty("--card", cardHex);
  root.style.setProperty("--card-rgb", hexToRgbString(cardHex));
  root.style.setProperty("--primary", theme.primaryColor);
  root.style.setProperty("--primary-rgb", hexToRgbString(theme.primaryColor));
  root.style.setProperty("--primary-fg", primaryFg);
  root.style.setProperty("--accent", theme.accentColor);
  root.style.setProperty("--accent-rgb", hexToRgbString(theme.accentColor));
  root.style.setProperty("--accent-fg", accentFg);
  root.style.setProperty("--text", textHex);
  root.style.setProperty("--text-rgb", hexToRgbString(textHex));
  root.style.setProperty("--muted", mutedHex);
  root.style.setProperty("--muted-rgb", hexToRgbString(mutedHex));
}

function healBlockedUrl(url: string | undefined, fallback: string): string {
  if (!url) return url ?? fallback;
  return url.includes(BLOCKED_BLOB_HOST) ? fallback : url;
}

function mergeSavedConfig(parsed: Partial<SiteConfig>): SiteConfig {
  const brand = {
    ...DEFAULT_SITE_CONFIG.brand,
    ...parsed.brand,
    socials: {
      ...DEFAULT_SITE_CONFIG.brand.socials,
      ...parsed.brand?.socials,
    },
  };
  brand.logoUrl = healBlockedUrl(
    brand.logoUrl,
    DEFAULT_SITE_CONFIG.brand.logoUrl
  );
  brand.heroImageUrl = healBlockedUrl(
    brand.heroImageUrl,
    DEFAULT_SITE_CONFIG.brand.heroImageUrl
  );

  const about = {
    ...DEFAULT_SITE_CONFIG.about,
    ...parsed.about,
    stats:
      Array.isArray(parsed.about?.stats) && parsed.about.stats.length > 0
        ? parsed.about.stats
        : DEFAULT_SITE_CONFIG.about.stats,
  };
  about.imageUrl = healBlockedUrl(
    about.imageUrl,
    DEFAULT_SITE_CONFIG.about.imageUrl
  );
  if (about.secondaryImage1?.includes(BLOCKED_BLOB_HOST)) {
    about.secondaryImage1 = DEFAULT_SITE_CONFIG.about.secondaryImage1;
  }
  if (about.secondaryImage2?.includes(BLOCKED_BLOB_HOST)) {
    about.secondaryImage2 = DEFAULT_SITE_CONFIG.about.secondaryImage2;
  }

  const logisticsImages = (
    Array.isArray(parsed.logisticsImages) && parsed.logisticsImages.length > 0
      ? parsed.logisticsImages
      : DEFAULT_SITE_CONFIG.logisticsImages
  ).map((u, idx) =>
    healBlockedUrl(
      u,
      DEFAULT_SITE_CONFIG.logisticsImages[idx] ||
        "/images/logistics-sourcing.jpg"
    )
  );

  const newsImages = (
    Array.isArray(parsed.newsImages) && parsed.newsImages.length > 0
      ? parsed.newsImages
      : DEFAULT_SITE_CONFIG.newsImages
  ).map((u, idx) =>
    healBlockedUrl(
      u,
      DEFAULT_SITE_CONFIG.newsImages[idx] || "/images/news-benzoin.jpg"
    )
  );

  const collections = (
    Array.isArray(parsed.collections) && parsed.collections.length > 0
      ? parsed.collections
      : DEFAULT_SITE_CONFIG.collections
  ).map((col) => {
    const def = DEFAULT_SITE_CONFIG.collections.find((d) => d.id === col.id);
    return {
      ...col,
      imageUrl: healBlockedUrl(
        col.imageUrl,
        def?.imageUrl || "/images/prod-coconut.jpg"
      ),
    };
  });

  const products = (
    Array.isArray(parsed.products) && parsed.products.length > 0
      ? parsed.products
      : DEFAULT_SITE_CONFIG.products
  ).map((prod) => {
    const def = DEFAULT_SITE_CONFIG.products.find((d) => d.id === prod.id);
    return {
      ...prod,
      imageUrl: healBlockedUrl(
        prod.imageUrl,
        def?.imageUrl || "/images/prod-coconut.jpg"
      ),
      gallery: Array.isArray(prod.gallery)
        ? prod.gallery.filter((u) => !u.includes(BLOCKED_BLOB_HOST))
        : prod.gallery,
    };
  });

  return {
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
    brand,
    about,
    sections: { ...DEFAULT_SITE_CONFIG.sections, ...parsed.sections },
    logisticsImages,
    newsImages,
    collections,
    products,
    inquiries: Array.isArray(parsed.inquiries)
      ? parsed.inquiries
      : DEFAULT_SITE_CONFIG.inquiries,
  };
}

/**
 * Ensures any legacy base64 data:image/... strings (from before Vercel Blob)
 * are uploaded one-by-one to /api/admin/upload so PUT /api/cms stays tiny.
 */
async function migrateInlineDataUrlsClient(
  source: SiteConfig
): Promise<SiteConfig> {
  const clone: SiteConfig = JSON.parse(JSON.stringify(source)) as SiteConfig;

  const swap = async (
    val: string | undefined,
    folder: string
  ): Promise<string | undefined> => {
    if (!val || !val.startsWith("data:image/")) return val;
    return uploadDataUrlToCloud(val, folder);
  };

  clone.brand.logoUrl =
    (await swap(clone.brand.logoUrl, "brand")) ?? clone.brand.logoUrl;
  clone.brand.heroImageUrl =
    (await swap(clone.brand.heroImageUrl, "brand")) ?? clone.brand.heroImageUrl;
  clone.about.imageUrl =
    (await swap(clone.about.imageUrl, "about")) ?? clone.about.imageUrl;
  clone.about.secondaryImage1 = await swap(
    clone.about.secondaryImage1,
    "about"
  );
  clone.about.secondaryImage2 = await swap(
    clone.about.secondaryImage2,
    "about"
  );

  if (Array.isArray(clone.logisticsImages)) {
    for (let i = 0; i < clone.logisticsImages.length; i++) {
      clone.logisticsImages[i] =
        (await swap(clone.logisticsImages[i], "logistics")) ??
        clone.logisticsImages[i];
    }
  }

  if (Array.isArray(clone.newsImages)) {
    for (let i = 0; i < clone.newsImages.length; i++) {
      clone.newsImages[i] =
        (await swap(clone.newsImages[i], "news")) ?? clone.newsImages[i];
    }
  }

  for (const col of clone.collections) {
    col.imageUrl =
      (await swap(col.imageUrl, "collections")) ?? col.imageUrl;
  }

  for (const prod of clone.products) {
    prod.imageUrl = (await swap(prod.imageUrl, "products")) ?? prod.imageUrl;
    if (Array.isArray(prod.gallery)) {
      for (let i = 0; i < prod.gallery.length; i++) {
        prod.gallery[i] =
          (await swap(prod.gallery[i], "products")) ?? prod.gallery[i];
      }
    }
  }

  return clone;
}

function formatNowTime(): string {
  return new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function SiteConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const configRef = useRef<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [locale, setLocaleState] = useState<Locale>("en");
  const [hydrated, setHydrated] = useState(false);
  const [lastPublishedAt, setLastPublishedAt] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSyncError, setLastSyncError] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);

  const setConfigSynced = useCallback(
    (updater: SiteConfig | ((prev: SiteConfig) => SiteConfig)): SiteConfig => {
      const next =
        typeof updater === "function" ? updater(configRef.current) : updater;
      configRef.current = next;
      setConfig(next);
      return next;
    },
    []
  );

  const fetchCloudConfig = useCallback(async (): Promise<SiteConfig | null> => {
    try {
      const res = await fetch(`/api/cms?t=${Date.now()}`, {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        ok?: boolean;
        config?: Partial<SiteConfig> | null;
      };
      if (data?.ok && data.config) {
        return mergeSavedConfig(data.config);
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  const refreshFromCloud = useCallback(async () => {
    const cloud = await fetchCloudConfig();
    if (cloud) {
      setConfigSynced(cloud);
      setHasUnsavedChanges(false);
      saveCmsConfig(STORAGE_KEY, cloud).catch(() => {
        // ignore local cache failure
      });
    }
  }, [fetchCloudConfig, setConfigSynced]);

  // Initial hydration: quick local cache paint, then authoritative cloud sync from Vercel Blob
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const localSaved = await loadCmsConfig<Partial<SiteConfig>>(STORAGE_KEY);
        if (active && localSaved) {
          setConfigSynced(mergeSavedConfig(localSaved));
        }

        try {
          const savedCart = localStorage.getItem(CART_KEY);
          if (active && savedCart) {
            setCart(JSON.parse(savedCart));
          }
          const savedLocale = localStorage.getItem(LOCALE_KEY) as Locale | null;
          if (active && (savedLocale === "vi" || savedLocale === "en")) {
            setLocaleState(savedLocale);
          }
        } catch {
          // ignore
        }

        const cloudConfig = await fetchCloudConfig();
        if (active && cloudConfig) {
          setConfigSynced(cloudConfig);
          saveCmsConfig(STORAGE_KEY, cloudConfig).catch(() => {
            // ignore
          });
        }
      } catch {
        // Fallback to defaults
      } finally {
        if (active) setHydrated(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [fetchCloudConfig, setConfigSynced]);

  // Cross-tab sync when another tab saves/publishes CMS updates
  useEffect(() => {
    return subscribeCmsSync(STORAGE_KEY, () => {
      loadCmsConfig<Partial<SiteConfig>>(STORAGE_KEY)
        .then((saved) => {
          if (saved) {
            setConfigSynced(mergeSavedConfig(saved));
          }
        })
        .catch(() => {
          // ignore
        });
    });
  }, [setConfigSynced]);

  useEffect(() => {
    applyCssVariables(config.theme);
  }, [config.theme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  const clearSyncError = useCallback(() => {
    setLastSyncError(null);
    setSessionExpired(false);
  }, []);

  const applyRestoredConfig = useCallback(
    (restored: SiteConfig) => {
      const merged = mergeSavedConfig(restored);
      setConfigSynced(merged);
      setHasUnsavedChanges(false);
      setLastSyncError(null);
      setLastPublishedAt(formatNowTime());
      saveCmsConfig(STORAGE_KEY, merged).catch(() => {
        // ignore
      });
    },
    [setConfigSynced]
  );

  const publishChanges = useCallback(
    async (overrideConfig?: SiteConfig): Promise<PublishResult> => {
      const target = overrideConfig ?? configRef.current;
      setIsPublishing(true);
      setLastSyncError(null);

      try {
        // Upload any legacy inline base64 images to Neon media table first
        const externalized = await migrateInlineDataUrlsClient(target);

        const res = await fetch("/api/cms", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ config: externalized }),
        });

        let payload: {
          ok?: boolean;
          config?: SiteConfig;
          error?: string;
        } = {};
        try {
          payload = (await res.json()) as typeof payload;
        } catch {
          // non-JSON response
        }

        if (!res.ok || !payload.ok) {
          if (res.status === 401) {
            setSessionExpired(true);
          }
          const errMsg =
            res.status === 401
              ? payload.error ||
                "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại."
              : payload.error ||
                `Không thể đẩy dữ liệu lên máy chủ (HTTP ${res.status}). Vui lòng thử lại.`;
          setLastSyncError(errMsg);
          return { ok: false, error: errMsg };
        }

        setSessionExpired(false);
        const finalConfig = payload.config
          ? mergeSavedConfig(payload.config)
          : externalized;

        setConfigSynced(finalConfig);
        setHasUnsavedChanges(false);

        saveCmsConfig(STORAGE_KEY, finalConfig).catch(() => {
          // Non-fatal: already persisted safely in Neon Postgres!
        });

        const now = formatNowTime();
        setLastPublishedAt(now);
        return { ok: true, publishedAt: now };
      } catch (err) {
        if (err instanceof AdminAuthExpiredError) {
          setSessionExpired(true);
        }
        const msg =
          err instanceof Error
            ? err.message
            : "Lỗi kết nối máy chủ khi lưu & xuất bản. Vui lòng kiểm tra mạng và thử lại.";
        setLastSyncError(msg);
        return { ok: false, error: msg };
      } finally {
        setIsPublishing(false);
      }
    },
    [setConfigSynced]
  );

  // Persist local IndexedDB draft cleanly whenever admin modifies settings
  const applyLocalDraft = useCallback(
    (updater: (prev: SiteConfig) => SiteConfig): SiteConfig => {
      const next = setConfigSynced(updater);
      setHasUnsavedChanges(true);
      saveCmsConfig(STORAGE_KEY, next).catch(() => {
        // ignore local cache quota
      });
      return next;
    },
    [setConfigSynced]
  );

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "vi" ? "en" : "vi");
  }, [locale, setLocale]);

  const updateTheme = useCallback(
    (partial: Partial<ThemeConfig>) => {
      applyLocalDraft((prev) => {
        const nextBg = partial.backgroundColor ?? prev.theme.backgroundColor;
        const derived =
          partial.backgroundColor !== undefined
            ? deriveSurfaceAndText(nextBg)
            : null;
        return {
          ...prev,
          theme: {
            ...prev.theme,
            ...partial,
            ...(derived
              ? {
                  cardColor: partial.cardColor ?? derived.cardColor,
                  textColor: partial.textColor ?? derived.textColor,
                }
              : {}),
            presetId: partial.presetId ?? "custom",
          },
        };
      });
    },
    [applyLocalDraft]
  );

  const applyThemePreset = useCallback(
    (presetId: Exclude<ThemePresetId, "custom">) => {
      const preset = THEME_PRESETS[presetId];
      if (!preset) return;
      applyLocalDraft((prev) => ({
        ...prev,
        theme: { ...preset.theme },
      }));
    },
    [applyLocalDraft]
  );

  const updateBrand = useCallback(
    (partial: Partial<BrandConfig>) => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        brand: { ...prev.brand, ...partial },
      }));
      // Auto-publish immediately when a new cloud-uploaded image is set or cleared
      const isCloudOrReset = (v: string | undefined) =>
        v !== undefined &&
        (v === "" || v.startsWith("/images/") || v.startsWith("/api/media/"));
      if (isCloudOrReset(partial.logoUrl) || isCloudOrReset(partial.heroImageUrl)) {
        void publishChanges(next);
      }
    },
    [applyLocalDraft, publishChanges]
  );

  const updateSocials = useCallback(
    (partial: Partial<SocialLinks>) => {
      applyLocalDraft((prev) => ({
        ...prev,
        brand: {
          ...prev.brand,
          socials: { ...prev.brand.socials, ...partial },
        },
      }));
    },
    [applyLocalDraft]
  );

  const updateAbout = useCallback(
    (partial: Partial<AboutConfig>) => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        about: { ...prev.about, ...partial },
      }));
      const isCloudOrReset = (v: string | undefined) =>
        v !== undefined &&
        (v === "" || v.startsWith("/images/") || v.startsWith("/api/media/"));
      if (
        isCloudOrReset(partial.imageUrl) ||
        isCloudOrReset(partial.secondaryImage1) ||
        isCloudOrReset(partial.secondaryImage2)
      ) {
        void publishChanges(next);
      }
    },
    [applyLocalDraft, publishChanges]
  );

  const updateSections = useCallback(
    (partial: Partial<SectionVisibility>) => {
      applyLocalDraft((prev) => ({
        ...prev,
        sections: { ...prev.sections, ...partial },
      }));
    },
    [applyLocalDraft]
  );

  const updateLogisticsImage = useCallback(
    (index: number, imageUrl: string) => {
      const next = applyLocalDraft((prev) => {
        const arr = [
          ...(prev.logisticsImages ?? DEFAULT_SITE_CONFIG.logisticsImages),
        ];
        arr[index] = imageUrl;
        return { ...prev, logisticsImages: arr };
      });
      if (imageUrl === "" || imageUrl.startsWith("/api/media/")) {
        void publishChanges(next);
      }
    },
    [applyLocalDraft, publishChanges]
  );

  const updateNewsImage = useCallback(
    (index: number, imageUrl: string) => {
      const next = applyLocalDraft((prev) => {
        const arr = [...(prev.newsImages ?? DEFAULT_SITE_CONFIG.newsImages)];
        arr[index] = imageUrl;
        return { ...prev, newsImages: arr };
      });
      if (imageUrl === "" || imageUrl.startsWith("/api/media/")) {
        void publishChanges(next);
      }
    },
    [applyLocalDraft, publishChanges]
  );

  const resetAllConfig = useCallback(async (): Promise<PublishResult> => {
    setIsPublishing(true);
    setLastSyncError(null);
    try {
      const res = await fetch("/api/cms", {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (!res.ok && res.status === 401) {
        const err = "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.";
        setLastSyncError(err);
        return { ok: false, error: err };
      }
      setConfigSynced(DEFAULT_SITE_CONFIG);
      setHasUnsavedChanges(false);
      await deleteCmsConfig(STORAGE_KEY).catch(() => {
        // ignore
      });
      const now = formatNowTime();
      setLastPublishedAt(now);
      return { ok: true, publishedAt: now };
    } catch {
      const err = "Không thể khôi phục cấu hình trên máy chủ. Vui lòng thử lại.";
      setLastSyncError(err);
      return { ok: false, error: err };
    } finally {
      setIsPublishing(false);
    }
  }, [setConfigSynced]);

  // Collections CRUD — immediately publish to cloud
  const addCollection = useCallback(
    async (col: Omit<Collection, "id">): Promise<PublishResult> => {
      const newCol: Collection = {
        ...col,
        id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      };
      const next = applyLocalDraft((prev) => ({
        ...prev,
        collections: [...prev.collections, newCol],
      }));
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const updateCollection = useCallback(
    async (
      id: string,
      updates: Partial<Collection>
    ): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        collections: prev.collections.map((c) =>
          c.id === id ? { ...c, ...updates } : c
        ),
      }));
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const deleteCollection = useCallback(
    async (id: string): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => {
        const remaining = prev.collections.filter((c) => c.id !== id);
        const fallbackId = remaining[0]?.id ?? "";
        return {
          ...prev,
          collections: remaining,
          products: prev.products.map((p) =>
            p.collectionId === id ? { ...p, collectionId: fallbackId } : p
          ),
        };
      });
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const reorderCollection = useCallback(
    async (
      id: string,
      action: "top" | "up" | "down"
    ): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => {
        const arr = [...prev.collections];
        const idx = arr.findIndex((c) => c.id === id);
        if (idx === -1) return prev;
        if (action === "top") {
          if (idx === 0) return prev;
          const [item] = arr.splice(idx, 1);
          arr.unshift(item);
        } else {
          const targetIdx = action === "up" ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= arr.length) return prev;
          [arr[idx], arr[targetIdx]] = [arr[targetIdx], arr[idx]];
        }
        return { ...prev, collections: arr };
      });
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  // Products CRUD — immediately publish to cloud
  const addProduct = useCallback(
    async (product: Omit<Product, "id">): Promise<PublishResult> => {
      const newProduct: Product = {
        ...product,
        id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      };
      const next = applyLocalDraft((prev) => ({
        ...prev,
        products: [newProduct, ...prev.products],
      }));
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const updateProduct = useCallback(
    async (id: string, updates: Partial<Product>): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      }));
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const duplicateProduct = useCallback(
    async (id: string): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => {
        const target = prev.products.find((p) => p.id === id);
        if (!target) return prev;
        const copy: Product = {
          ...target,
          id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: `${target.name} (Bản sao)`,
          nameEn: target.nameEn ? `${target.nameEn} (Copy)` : undefined,
          featured: false,
        };
        const idx = prev.products.findIndex((p) => p.id === id);
        const arr = [...prev.products];
        arr.splice(idx + 1, 0, copy);
        return { ...prev, products: arr };
      });
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const deleteProduct = useCallback(
    async (id: string): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
      }));
      setCart((prev) => prev.filter((item) => item.productId !== id));
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const reorderProduct = useCallback(
    async (
      id: string,
      action: "top" | "up" | "down",
      scope?: { collectionId?: string; onlyFeatured?: boolean }
    ): Promise<PublishResult> => {
      const next = applyLocalDraft((prev) => {
        const arr = [...prev.products];
        const idx = arr.findIndex((p) => p.id === id);
        if (idx === -1) return prev;

        const matchesScope = (p: Product) => {
          if (
            scope?.collectionId &&
            scope.collectionId !== "all" &&
            p.collectionId !== scope.collectionId
          ) {
            return false;
          }
          if (scope?.onlyFeatured && !p.featured) return false;
          return true;
        };

        if (action === "top") {
          const [item] = arr.splice(idx, 1);
          arr.unshift(item);
          return { ...prev, products: arr };
        }

        // Find the nearest sibling inside the active filter scope so Up/Down always visibly moves 1 row
        const step = action === "up" ? -1 : 1;
        let targetIdx = idx + step;
        while (
          targetIdx >= 0 &&
          targetIdx < arr.length &&
          !matchesScope(arr[targetIdx])
        ) {
          targetIdx += step;
        }
        if (targetIdx < 0 || targetIdx >= arr.length) return prev;
        [arr[idx], arr[targetIdx]] = [arr[targetIdx], arr[idx]];
        return { ...prev, products: arr };
      });
      return publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const addToCart = useCallback(
    (productId: string, quantity?: string) => {
      const product = config.products.find((p) => p.id === productId);
      const defaultQty = quantity || product?.moq || "1 x 20ft FCL";
      setCart((prev) => {
        const exists = prev.find((i) => i.productId === productId);
        if (exists) {
          return prev.map((i) =>
            i.productId === productId
              ? { ...i, quantity: quantity || i.quantity }
              : i
          );
        }
        return [...prev, { productId, quantity: defaultQty }];
      });
    },
    [config.products]
  );

  const updateCartItem = useCallback(
    (productId: string, quantity: string, note?: string) => {
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity, note: note ?? item.note }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const submitRfq = useCallback(
    (payload: SubmitRfqPayload) => {
      const id = `RFQ-${new Date().getFullYear()}-${String(
        Math.floor(100 + Math.random() * 900)
      )}`;
      const items = cart.map((c) => {
        const prod = configRef.current.products.find(
          (p) => p.id === c.productId
        );
        return {
          productId: c.productId,
          productName: prod
            ? locale === "en" && prod.nameEn
              ? prod.nameEn
              : prod.name
            : c.productId,
          quantity: c.quantity,
          moq: prod?.moq ?? "Standard",
        };
      });

      const inquiry: RfqInquiry = {
        id,
        createdAt: new Date().toISOString(),
        status: "New",
        ...payload,
        items,
      };

      setConfigSynced((prev) => ({
        ...prev,
        inquiries: [inquiry, ...prev.inquiries],
      }));
      setCart([]);

      // Persist buyer inquiry to cloud so admins see it from any device
      fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiry }),
      }).catch(() => {
        // ignore network hiccup
      });

      return id;
    },
    [cart, locale, setConfigSynced]
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: RfqStatus) => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((inq) =>
          inq.id === id ? { ...inq, status } : inq
        ),
      }));
      void publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      const next = applyLocalDraft((prev) => ({
        ...prev,
        inquiries: prev.inquiries.filter((inq) => inq.id !== id),
      }));
      void publishChanges(next);
    },
    [applyLocalDraft, publishChanges]
  );

  const value = useMemo<SiteConfigContextValue>(
    () => ({
      config,
      hydrated,
      locale,
      setLocale,
      toggleLocale,
      updateTheme,
      applyThemePreset,
      updateBrand,
      updateSocials,
      updateAbout,
      updateSections,
      updateLogisticsImage,
      updateNewsImage,
      resetAllConfig,
      publishChanges,
      refreshFromCloud,
      lastPublishedAt,
      isPublishing,
      hasUnsavedChanges,
      lastSyncError,
      sessionExpired,
      clearSyncError,
      applyRestoredConfig,
      addCollection,
      updateCollection,
      deleteCollection,
      reorderCollection,
      addProduct,
      updateProduct,
      duplicateProduct,
      deleteProduct,
      reorderProduct,
      cart,
      isCartOpen,
      setCartOpen,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      submitRfq,
      updateInquiryStatus,
      deleteInquiry,
    }),
    [
      config,
      hydrated,
      locale,
      setLocale,
      toggleLocale,
      updateTheme,
      applyThemePreset,
      updateBrand,
      updateSocials,
      updateAbout,
      updateSections,
      updateLogisticsImage,
      updateNewsImage,
      resetAllConfig,
      publishChanges,
      refreshFromCloud,
      lastPublishedAt,
      isPublishing,
      hasUnsavedChanges,
      lastSyncError,
      sessionExpired,
      clearSyncError,
      applyRestoredConfig,
      addCollection,
      updateCollection,
      deleteCollection,
      reorderCollection,
      addProduct,
      updateProduct,
      duplicateProduct,
      deleteProduct,
      reorderProduct,
      cart,
      isCartOpen,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      submitRfq,
      updateInquiryStatus,
      deleteInquiry,
    ]
  );

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error("useSiteConfig must be used inside SiteConfigProvider");
  }
  return ctx;
}
