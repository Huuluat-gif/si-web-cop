import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/adminAuth";
import { listConfigHistory, restoreConfigVersion } from "@/lib/cmsDb";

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
    const versions = await listConfigHistory();
    return NextResponse.json(
      { ok: true, versions },
      { status: 200, headers: NO_STORE }
    );
  } catch (err) {
    console.error("[api/admin/history] GET failed:", err);
    return NextResponse.json(
      { ok: false, error: "Không tải được lịch sử xuất bản." },
      { status: 500, headers: NO_STORE }
    );
  }
}

export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED", error: "Chưa đăng nhập Admin." },
      { status: 401, headers: NO_STORE }
    );
  }

  try {
    const body = (await req.json()) as { id?: number };
    const id = Number(body?.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { ok: false, error: "ID bản sao lưu không hợp lệ." },
        { status: 400, headers: NO_STORE }
      );
    }

    const restored = await restoreConfigVersion(id, admin.username);
    if (!restored) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bản sao lưu này." },
        { status: 404, headers: NO_STORE }
      );
    }

    return NextResponse.json(
      { ok: true, config: restored },
      { status: 200, headers: NO_STORE }
    );
  } catch (err) {
    console.error("[api/admin/history] POST failed:", err);
    return NextResponse.json(
      { ok: false, error: "Khôi phục bản sao lưu thất bại." },
      { status: 500, headers: NO_STORE }
    );
  }
}
