import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const COOKIE_NAME = "si_admin_session";
const PASSWORD_SALT = "si_export_b2b_2026_salt_v1";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "si_export_b2b_hmac_secret_2026_x9k2m7p4q1";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface AdminAccount {
  username: string;
  displayName: string;
  passwordHash: string;
}

const ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    username: "admin.luat",
    displayName: "Hữu Luật",
    passwordHash:
      "52c3926ddc23f38bd0006d74610722b7cd29fd447e91cbee1157f0290dd5795b",
  },
  {
    username: "admin.vinh",
    displayName: "Trần Vinh",
    passwordHash:
      "d2203689785dc7d9f2c6f2c7d90202cb7c3a618110b2c119704cd7403ac9e025",
  },
];

// Simple in-memory rate limiter (resets on cold start)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;

function hashPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(`${PASSWORD_SALT}:${password}`)
    .digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSession(payload: {
  username: string;
  displayName: string;
  exp: number;
}): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifySession(
  token: string | undefined
): { username: string; displayName: string } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  if (!safeEqualHex(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as { username?: string; displayName?: string; exp?: number };
    if (
      !parsed.username ||
      !parsed.displayName ||
      !parsed.exp ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return { username: parsed.username, displayName: parsed.displayName };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const user = verifySession(token);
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
  const inputHash = hashPassword(password);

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

  const token = signSession({
    username: account.username,
    displayName: account.displayName,
    exp: now + SESSION_TTL_SECONDS * 1000,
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

  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true }, { status: 200 });
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
