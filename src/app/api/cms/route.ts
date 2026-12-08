import { NextRequest, NextResponse } from "next/server";
import { del, put } from "@vercel/blob";
import { getAdminFromRequest } from "@/lib/adminAuth";
import {
  CMS_BLOB_PATH,
  hasBlobCredentials,
  readCloudCmsConfig,
} from "@/lib/cmsCloud";
import { SiteConfig } from "@/types/site";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

async function uploadDataUrlIfNeeded(
  value: string | undefined,
  folder: string
): Promise<string | undefined> {
  if (!value || !value.startsWith("data:image/")) return value;
  const match = value.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return value;
  const mime = match[1].toLowerCase();
  const base64 = match[2];
  const buffer = Buffer.from(base64, "base64");
  const extMap: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/gif": "gif",
  };
  const ext = extMap[mime] || "jpg";
  const blob = await put(
    `media/${folder}/migrated-${Date.now()}.${ext}`,
    buffer,
    {
      access: "public",
      contentType: mime,
      addRandomSuffix: true,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    }
  );
  return blob.url;
}

/**
 * Safety net: converts any stray inline base64 data:image URLs inside SiteConfig
 * into hosted Vercel Blob CDN URLs so site-config-v1.json always stays small & fast.
 */
async function externalizeInlineImages(config: SiteConfig): Promise<SiteConfig> {
  const next: SiteConfig = structuredClone(config);

  if (next.brand) {
    next.brand.logoUrl =
      (await uploadDataUrlIfNeeded(next.brand.logoUrl, "brand")) ??
      next.brand.logoUrl;
    next.brand.heroImageUrl =
      (await uploadDataUrlIfNeeded(next.brand.heroImageUrl, "brand")) ??
      next.brand.heroImageUrl;
  }

  if (next.about) {
    next.about.imageUrl =
      (await uploadDataUrlIfNeeded(next.about.imageUrl, "about")) ??
      next.about.imageUrl;
    next.about.secondaryImage1 = await uploadDataUrlIfNeeded(
      next.about.secondaryImage1,
      "about"
    );
    next.about.secondaryImage2 = await uploadDataUrlIfNeeded(
      next.about.secondaryImage2,
      "about"
    );
  }

  if (Array.isArray(next.logisticsImages)) {
    next.logisticsImages = await Promise.all(
      next.logisticsImages.map(
        async (url) => (await uploadDataUrlIfNeeded(url, "logistics")) ?? url
      )
    );
  }

  if (Array.isArray(next.newsImages)) {
    next.newsImages = await Promise.all(
      next.newsImages.map(
        async (url) => (await uploadDataUrlIfNeeded(url, "news")) ?? url
      )
    );
  }

  if (Array.isArray(next.collections)) {
    for (const col of next.collections) {
      col.imageUrl =
        (await uploadDataUrlIfNeeded(col.imageUrl, "collections")) ??
        col.imageUrl;
    }
  }

  if (Array.isArray(next.products)) {
    for (const prod of next.products) {
      prod.imageUrl =
        (await uploadDataUrlIfNeeded(prod.imageUrl, "products")) ??
        prod.imageUrl;
      if (Array.isArray(prod.gallery) && prod.gallery.length > 0) {
        prod.gallery = await Promise.all(
          prod.gallery.map(
            async (url) => (await uploadDataUrlIfNeeded(url, "products")) ?? url
          )
        );
      }
    }
  }

  return next;
}

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  const stored = await readCloudCmsConfig();

  if (!stored) {
    return NextResponse.json(
      { ok: true, config: null, cloudConfigured: hasBlobCredentials() },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  // Only expose customer RFQ inquiries to authenticated admins
  const safeConfig: Partial<SiteConfig> = admin
    ? stored
    : { ...stored, inquiries: [] };

  return NextResponse.json(
    { ok: true, config: safeConfig, cloudConfigured: true },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function PUT(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!hasBlobCredentials()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Chưa kết nối kho lưu trữ đám mây Vercel Blob.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = (await req.json()) as { config?: SiteConfig };
    if (!body?.config || typeof body.config !== "object") {
      return NextResponse.json(
        { ok: false, error: "Dữ liệu cấu hình CMS không hợp lệ." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const cleanedConfig = await externalizeInlineImages(body.config);
    const json = JSON.stringify(cleanedConfig);

    const blob = await put(CMS_BLOB_PATH, json, {
      access: "public",
      contentType: "application/json; charset=utf-8",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0,
    });

    return NextResponse.json(
      {
        ok: true,
        config: cleanedConfig,
        url: blob.url,
        updatedAt: new Date().toISOString(),
        updatedBy: admin.username,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[api/cms] PUT failed:", err);
    const msg =
      err instanceof Error ? err.message : "Lỗi máy chủ khi xuất bản.";
    return NextResponse.json(
      { ok: false, error: `Xuất bản lên máy chủ thất bại: ${msg}` },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!hasBlobCredentials()) {
    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  }

  try {
    await del(CMS_BLOB_PATH);
  } catch {
    // Ignore if already deleted
  }

  return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
}
