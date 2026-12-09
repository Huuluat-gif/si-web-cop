import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/adminAuth";
import {
  clearCloudCmsConfig,
  hasDatabaseUrl,
  readCloudCmsConfig,
  sanitizeBlockedBlobUrls,
  saveMediaFile,
  writeCloudCmsConfig,
} from "@/lib/cmsDb";
import { SiteConfig } from "@/types/site";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

async function externalizeDataUrl(
  value: string | undefined,
  folder: string,
  uploadedBy: string
): Promise<string | undefined> {
  if (!value || !value.startsWith("data:image/")) return value;
  const match = value.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return value;
  const mime = match[1].toLowerCase();
  const buffer = Buffer.from(match[2], "base64");
  const ext = mime.includes("png")
    ? "png"
    : mime.includes("webp")
    ? "webp"
    : mime.includes("svg")
    ? "svg"
    : "jpg";
  const saved = await saveMediaFile({
    buffer,
    contentType: mime === "image/jpg" ? "image/jpeg" : mime,
    filename: `migrated-${Date.now()}.${ext}`,
    folder,
    uploadedBy,
  });
  return saved.url;
}

/**
 * Safety net: converts any stray inline base64 data:image URLs inside SiteConfig
 * into Neon cms_media URLs (/api/media/m_...) so JSON config stays tiny & fast.
 */
async function externalizeInlineImages(
  config: SiteConfig,
  uploadedBy: string
): Promise<SiteConfig> {
  const next: SiteConfig = sanitizeBlockedBlobUrls(config);

  if (next.brand) {
    next.brand.logoUrl =
      (await externalizeDataUrl(next.brand.logoUrl, "brand", uploadedBy)) ??
      next.brand.logoUrl;
    next.brand.heroImageUrl =
      (await externalizeDataUrl(next.brand.heroImageUrl, "brand", uploadedBy)) ??
      next.brand.heroImageUrl;
  }

  if (next.about) {
    next.about.imageUrl =
      (await externalizeDataUrl(next.about.imageUrl, "about", uploadedBy)) ??
      next.about.imageUrl;
    next.about.secondaryImage1 = await externalizeDataUrl(
      next.about.secondaryImage1,
      "about",
      uploadedBy
    );
    next.about.secondaryImage2 = await externalizeDataUrl(
      next.about.secondaryImage2,
      "about",
      uploadedBy
    );
  }

  if (Array.isArray(next.logisticsImages)) {
    for (let i = 0; i < next.logisticsImages.length; i++) {
      next.logisticsImages[i] =
        (await externalizeDataUrl(
          next.logisticsImages[i],
          "logistics",
          uploadedBy
        )) ?? next.logisticsImages[i];
    }
  }

  if (Array.isArray(next.newsImages)) {
    for (let i = 0; i < next.newsImages.length; i++) {
      next.newsImages[i] =
        (await externalizeDataUrl(next.newsImages[i], "news", uploadedBy)) ??
        next.newsImages[i];
    }
  }

  if (Array.isArray(next.collections)) {
    for (const col of next.collections) {
      col.imageUrl =
        (await externalizeDataUrl(col.imageUrl, "collections", uploadedBy)) ??
        col.imageUrl;
    }
  }

  if (Array.isArray(next.products)) {
    for (const prod of next.products) {
      prod.imageUrl =
        (await externalizeDataUrl(prod.imageUrl, "products", uploadedBy)) ??
        prod.imageUrl;
      if (Array.isArray(prod.gallery) && prod.gallery.length > 0) {
        for (let i = 0; i < prod.gallery.length; i++) {
          prod.gallery[i] =
            (await externalizeDataUrl(
              prod.gallery[i],
              "products",
              uploadedBy
            )) ?? prod.gallery[i];
        }
      }
    }
  }

  return next;
}

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  try {
    const stored = await readCloudCmsConfig();

    if (!stored) {
      return NextResponse.json(
        {
          ok: true,
          config: null,
          cloudConfigured: hasDatabaseUrl(),
          provider: "neon-postgres",
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    // Protect customer RFQ contact details from public unauthenticated access
    const safeConfig: Partial<SiteConfig> = admin
      ? stored
      : { ...stored, inquiries: [] };

    return NextResponse.json(
      {
        ok: true,
        config: safeConfig,
        cloudConfigured: true,
        provider: "neon-postgres",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[api/cms] GET error:", err);
    return NextResponse.json(
      {
        ok: true,
        config: null,
        cloudConfigured: hasDatabaseUrl(),
        provider: "neon-postgres",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        code: "UNAUTHORIZED",
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!hasDatabaseUrl()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Chưa kết nối cơ sở dữ liệu đám mây Neon Postgres.",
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

    const cleanedConfig = await externalizeInlineImages(
      body.config,
      admin.username
    );
    const { updatedAt } = await writeCloudCmsConfig(
      cleanedConfig,
      admin.username,
      true
    );

    return NextResponse.json(
      {
        ok: true,
        config: cleanedConfig,
        updatedAt,
        updatedBy: admin.username,
        provider: "neon-postgres",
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
        code: "UNAUTHORIZED",
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    await clearCloudCmsConfig();
    return NextResponse.json(
      { ok: true },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[api/cms] DELETE failed:", err);
    return NextResponse.json(
      { ok: false, error: "Khôi phục mặc định thất bại." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
