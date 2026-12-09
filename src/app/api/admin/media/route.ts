import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/adminAuth";
import {
  collectUsedMediaIds,
  deleteMediaById,
  deleteOrphanMedia,
  listMediaFiles,
  readCloudCmsConfig,
} from "@/lib/cmsDb";

export const dynamic = "force-dynamic";

const NO_STORE = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED", error: "Chưa đăng nhập Admin." },
      { status: 401, headers: NO_STORE }
    );
  }

  try {
    const [listing, currentConfig] = await Promise.all([
      listMediaFiles(),
      readCloudCmsConfig(),
    ]);
    const usedIds = collectUsedMediaIds(currentConfig);

    return NextResponse.json(
      {
        ok: true,
        items: listing.items.map((item) => ({
          ...item,
          inUse: usedIds.has(item.id),
        })),
        totalFiles: listing.totalFiles,
        totalBytes: listing.totalBytes,
        quotaBytes: listing.quotaBytes,
        orphanCount: listing.items.filter((i) => !usedIds.has(i.id)).length,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (err) {
    console.error("[api/admin/media] GET failed:", err);
    return NextResponse.json(
      { ok: false, error: "Không tải được danh sách kho ảnh." },
      { status: 500, headers: NO_STORE }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED", error: "Chưa đăng nhập Admin." },
      { status: 401, headers: NO_STORE }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const mode = searchParams.get("mode");
    const id = searchParams.get("id");

    if (mode === "orphans") {
      const res = await deleteOrphanMedia();
      return NextResponse.json(
        { ok: true, ...res },
        { status: 200, headers: NO_STORE }
      );
    }

    if (!id || !/^m_[a-f0-9]{16}$/.test(id)) {
      return NextResponse.json(
        { ok: false, error: "Mã ảnh không hợp lệ." },
        { status: 400, headers: NO_STORE }
      );
    }

    await deleteMediaById(id);
    return NextResponse.json({ ok: true, id }, { status: 200, headers: NO_STORE });
  } catch (err) {
    console.error("[api/admin/media] DELETE failed:", err);
    return NextResponse.json(
      { ok: false, error: "Xóa ảnh thất bại." },
      { status: 500, headers: NO_STORE }
    );
  }
}
