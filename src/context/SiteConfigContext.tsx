"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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

const STORAGE_KEY = "si_export_cms_v24";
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
  resetAllConfig: () => void;
  publishChanges: () => Promise<{ ok: boolean; error?: string; publishedAt?: string }>;
  lastPublishedAt: string | null;
  // Collections CRUD
  addCollection: (col: Omit<Collection, "id">) => void;
  updateCollection: (id: string, updates: Partial<Collection>) => void;
  deleteCollection: (id: string) => void;
  // Products CRUD
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  duplicateProduct: (id: string) => void;
  deleteProduct: (id: string) => void;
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

function mergeSavedConfig(parsed: Partial<SiteConfig>): SiteConfig {
  return {
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
    brand: {
      ...DEFAULT_SITE_CONFIG.brand,
      ...parsed.brand,
      socials: {
        ...DEFAULT_SITE_CONFIG.brand.socials,
        ...parsed.brand?.socials,
      },
    },
    about: {
      ...DEFAULT_SITE_CONFIG.about,
      ...parsed.about,
      stats:
        Array.isArray(parsed.about?.stats) && parsed.about.stats.length > 0
          ? parsed.about.stats
          : DEFAULT_SITE_CONFIG.about.stats,
    },
    sections: { ...DEFAULT_SITE_CONFIG.sections, ...parsed.sections },
    logisticsImages:
      Array.isArray(parsed.logisticsImages) &&
      parsed.logisticsImages.length > 0
        ? parsed.logisticsImages
        : DEFAULT_SITE_CONFIG.logisticsImages,
    newsImages:
      Array.isArray(parsed.newsImages) && parsed.newsImages.length > 0
        ? parsed.newsImages
        : DEFAULT_SITE_CONFIG.newsImages,
    collections:
      Array.isArray(parsed.collections) && parsed.collections.length > 0
        ? parsed.collections
        : DEFAULT_SITE_CONFIG.collections,
    products:
      Array.isArray(parsed.products) && parsed.products.length > 0
        ? parsed.products
        : DEFAULT_SITE_CONFIG.products,
    inquiries: Array.isArray(parsed.inquiries)
      ? parsed.inquiries
      : DEFAULT_SITE_CONFIG.inquiries,
  };
}

export function SiteConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [locale, setLocaleState] = useState<Locale>("en");
  const [hydrated, setHydrated] = useState(false);
  const [lastPublishedAt, setLastPublishedAt] = useState<string | null>(null);

  // Initial hydration from IndexedDB (with seamless migration from localStorage)
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const saved = await loadCmsConfig<Partial<SiteConfig>>(STORAGE_KEY);
        if (active) {
          if (saved) {
            setConfig(mergeSavedConfig(saved));
          } else {
            setConfig(DEFAULT_SITE_CONFIG);
          }
        }
        const savedCart = localStorage.getItem(CART_KEY);
        if (active && savedCart) {
          setCart(JSON.parse(savedCart));
        }
        const savedLocale = localStorage.getItem(LOCALE_KEY) as Locale | null;
        if (active && (savedLocale === "vi" || savedLocale === "en")) {
          setLocaleState(savedLocale);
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
  }, []);

  // Cross-tab sync when another tab saves/publishes CMS updates
  useEffect(() => {
    return subscribeCmsSync(STORAGE_KEY, () => {
      loadCmsConfig<Partial<SiteConfig>>(STORAGE_KEY)
        .then((saved) => {
          if (saved) {
            setConfig(mergeSavedConfig(saved));
          }
        })
        .catch(() => {
          // ignore
        });
    });
  }, []);

  useEffect(() => {
    applyCssVariables(config.theme);
  }, [config.theme]);

  useEffect(() => {
    if (!hydrated) return;
    saveCmsConfig(STORAGE_KEY, config).catch(() => {
      // ignore background auto-save error; explicit publish reports status
    });
  }, [config, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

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

  const updateTheme = useCallback((partial: Partial<ThemeConfig>) => {
    setConfig((prev) => {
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
  }, []);

  const applyThemePreset = useCallback(
    (presetId: Exclude<ThemePresetId, "custom">) => {
      const preset = THEME_PRESETS[presetId];
      if (!preset) return;
      setConfig((prev) => ({
        ...prev,
        theme: { ...preset.theme },
      }));
    },
    []
  );

  const updateBrand = useCallback((partial: Partial<BrandConfig>) => {
    setConfig((prev) => ({
      ...prev,
      brand: { ...prev.brand, ...partial },
    }));
  }, []);

  const updateSocials = useCallback((partial: Partial<SocialLinks>) => {
    setConfig((prev) => ({
      ...prev,
      brand: {
        ...prev.brand,
        socials: { ...prev.brand.socials, ...partial },
      },
    }));
  }, []);

  const updateAbout = useCallback((partial: Partial<AboutConfig>) => {
    setConfig((prev) => ({
      ...prev,
      about: { ...prev.about, ...partial },
    }));
  }, []);

  const updateSections = useCallback((partial: Partial<SectionVisibility>) => {
    setConfig((prev) => ({
      ...prev,
      sections: { ...prev.sections, ...partial },
    }));
  }, []);

  const updateLogisticsImage = useCallback((index: number, imageUrl: string) => {
    setConfig((prev) => {
      const next = [...(prev.logisticsImages ?? DEFAULT_SITE_CONFIG.logisticsImages)];
      next[index] = imageUrl;
      return { ...prev, logisticsImages: next };
    });
  }, []);

  const updateNewsImage = useCallback((index: number, imageUrl: string) => {
    setConfig((prev) => {
      const next = [...(prev.newsImages ?? DEFAULT_SITE_CONFIG.newsImages)];
      next[index] = imageUrl;
      return { ...prev, newsImages: next };
    });
  }, []);

  const resetAllConfig = useCallback(() => {
    setConfig(DEFAULT_SITE_CONFIG);
    setLastPublishedAt(null);
    deleteCmsConfig(STORAGE_KEY).catch(() => {
      // ignore
    });
  }, []);

  const publishChanges = useCallback(async () => {
    try {
      await saveCmsConfig(STORAGE_KEY, config);
      const now = new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setLastPublishedAt(now);
      return { ok: true, publishedAt: now };
    } catch (err) {
      const isQuota =
        err instanceof DOMException &&
        (err.name === "QuotaExceededError" || err.code === 22);
      return {
        ok: false,
        error: isQuota
          ? "Bộ nhớ thiết bị đã hết dung lượng lưu trữ. Hãy giải phóng bộ nhớ trình duyệt hoặc dùng URL ảnh."
          : "Không thể lưu dữ liệu vào trình duyệt. Vui lòng thử lại.",
      };
    }
  }, [config]);

  // Collections CRUD
  const addCollection = useCallback((col: Omit<Collection, "id">) => {
    const newCol: Collection = {
      ...col,
      id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    };
    setConfig((prev) => ({
      ...prev,
      collections: [...prev.collections, newCol],
    }));
  }, []);

  const updateCollection = useCallback(
    (id: string, updates: Partial<Collection>) => {
      setConfig((prev) => ({
        ...prev,
        collections: prev.collections.map((c) =>
          c.id === id ? { ...c, ...updates } : c
        ),
      }));
    },
    []
  );

  const deleteCollection = useCallback((id: string) => {
    setConfig((prev) => {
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
  }, []);

  // Products CRUD
  const addProduct = useCallback((product: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setConfig((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setConfig((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  }, []);

  const duplicateProduct = useCallback((id: string) => {
    setConfig((prev) => {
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
      const next = [...prev.products];
      next.splice(idx + 1, 0, copy);
      return { ...prev, products: next };
    });
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    setCart((prev) => prev.filter((item) => item.productId !== id));
  }, []);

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
        const prod = config.products.find((p) => p.id === c.productId);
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

      setConfig((prev) => ({
        ...prev,
        inquiries: [inquiry, ...prev.inquiries],
      }));
      setCart([]);
      return id;
    },
    [cart, config.products, locale]
  );

  const updateInquiryStatus = useCallback((id: string, status: RfqStatus) => {
    setConfig((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id ? { ...inq, status } : inq
      ),
    }));
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((inq) => inq.id !== id),
    }));
  }, []);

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
      lastPublishedAt,
      addCollection,
      updateCollection,
      deleteCollection,
      addProduct,
      updateProduct,
      duplicateProduct,
      deleteProduct,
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
      lastPublishedAt,
      addCollection,
      updateCollection,
      deleteCollection,
      addProduct,
      updateProduct,
      duplicateProduct,
      deleteProduct,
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
