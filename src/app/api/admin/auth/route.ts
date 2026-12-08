import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_ACCOUNTS,
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_TTL_SECONDS,
  getAdminFromRequest,
  hashAdminPassword,
  safeEqualHex,
  signAdminSession,
} from "@/lib/adminAuth";

// Simple in-memory rate limiter (resets on cold start)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;

export async function GET(req: NextRequest) {
  const user = getAdminFromRequest(req);
  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, user }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const record = loginAttempts.get(ip);

  if (record && now < record.resetAt && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Bạn đã thử đăng nhập quá nhiều lần. Vui lòng chờ 15 phút rồi thử lại.",
      },
      { status: 429 }
    );
  }

  let body: { username?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu đăng nhập không hợp lệ." },
      { status: 400 }
    );
  }

  const username = (body.username ?? "").trim().toLowerCase();
  const password = body.password ?? "";

  const account = ADMIN_ACCOUNTS.find((a) => a.username === username);
  const inputHash = hashAdminPassword(password);

  if (!account || !safeEqualHex(inputHash, account.passwordHash)) {
    const nextCount =
      record && now < record.resetAt ? record.count + 1 : 1;
    loginAttempts.set(ip, {
      count: nextCount,
      resetAt: record && now < record.resetAt ? record.resetAt : now + WINDOW_MS,
    });
    return NextResponse.json(
      { ok: false, error: "Tên tài khoản hoặc mật khẩu không chính xác." },
      { status: 401 }
    );
  }

  loginAttempts.delete(ip);

  const token = signAdminSession({
    username: account.username,
    displayName: account.displayName,
    exp: now + ADMIN_SESSION_TTL_SECONDS * 1000,
  });

  const res = NextResponse.json(
    {
      ok: true,
      user: {
        username: account.username,
        displayName: account.displayName,
      },
    },
    { status: 200 }
  );

  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true }, { status: 200 });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
