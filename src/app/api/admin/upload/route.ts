import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/adminAuth";
import { hasDatabaseUrl, saveMediaFile } from "@/lib/cmsDb";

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

const MAX_BYTES = 4.2 * 1024 * 1024; // safely inside 4.5MB serverless body limit

function sanitizeSlug(raw: string): string {
  return (
    raw
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "products"
  );
}

export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        code: "UNAUTHORIZED",
        error: "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại.",
      },
      { status: 401 }
    );
  }

  if (!hasDatabaseUrl()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Chưa kết nối cơ sở dữ liệu Neon Postgres (thiếu DATABASE_URL).",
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

    if (file.size === 0) {
      return NextResponse.json(
        { ok: false, error: "File ảnh trống (0 bytes). Vui lòng chọn lại." },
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

    const buffer = Buffer.from(await file.arrayBuffer());
    const saved = await saveMediaFile({
      buffer,
      contentType: mime === "image/jpg" ? "image/jpeg" : mime,
      filename: file.name || `photo-${Date.now()}.webp`,
      folder,
      uploadedBy: admin.username,
    });

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        url: saved.url,
        size: saved.sizeBytes,
        contentType: mime,
        deduplicated: saved.deduplicated,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[api/admin/upload] failed:", err);
    const msg =
      err instanceof Error ? err.message : "Lỗi máy chủ khi lưu ảnh.";
    return NextResponse.json(
      { ok: false, error: `Tải ảnh lên thất bại: ${msg}` },
      { status: 500 }
    );
  }
}
