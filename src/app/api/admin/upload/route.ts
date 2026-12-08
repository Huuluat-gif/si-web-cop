import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminFromRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif",
]);

const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "image/avif": "avif",
};

const MAX_BYTES = 4.2 * 1024 * 1024; // stay safely inside 4.5MB serverless body limit

function sanitizeSlug(raw: string): string {
  return (
    raw
      .toLowerCase()
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "img"
  );
}

export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401 }
    );
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.VERCEL) {
    return NextResponse.json(
      {
        ok: false,
        error: "Chưa cấu hình Vercel Blob trên máy chủ (thiếu BLOB_READ_WRITE_TOKEN).",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") ?? "products");
    const folder = sanitizeSlug(folderRaw);

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy file ảnh gửi lên." },
        { status: 400 }
      );
    }

    const mime = (file.type || "image/jpeg").toLowerCase();
    if (!ALLOWED_TYPES.has(mime)) {
      return NextResponse.json(
        {
          ok: false,
          error: `Định dạng ảnh không hỗ trợ (${mime}). Vui lòng chọn JPG, PNG hoặc WebP.`,
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: "Ảnh quá lớn (>4MB sau khi nén). Vui lòng chọn ảnh nhẹ hơn.",
        },
        { status: 413 }
      );
    }

    const ext = EXT_BY_TYPE[mime] || "jpg";
    const baseName = sanitizeSlug(file.name || "photo");
    const pathname = `media/${folder}/${baseName}-${Date.now()}.${ext}`;

    const arrayBuffer = await file.arrayBuffer();
    const blob = await put(pathname, arrayBuffer, {
      access: "public",
      contentType: mime,
      addRandomSuffix: true,
      cacheControlMaxAge: 60 * 60 * 24 * 365, // immutable 1-year CDN cache for uploaded images
    });

    return NextResponse.json(
      {
        ok: true,
        url: blob.url,
        size: file.size,
        contentType: mime,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[api/admin/upload] failed:", err);
    const msg =
      err instanceof Error ? err.message : "Lỗi máy chủ khi tải ảnh lên.";
    return NextResponse.json(
      { ok: false, error: `Tải ảnh lên máy chủ thất bại: ${msg}` },
      { status: 500 }
    );
  }
}
