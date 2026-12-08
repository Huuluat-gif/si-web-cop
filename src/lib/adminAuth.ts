import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "si_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const PASSWORD_SALT = "si_export_b2b_2026_salt_v1";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "si_export_b2b_hmac_secret_2026_x9k2m7p4q1";

export interface AdminUser {
  username: string;
  displayName: string;
}

interface AdminAccount extends AdminUser {
  passwordHash: string;
}

export const ADMIN_ACCOUNTS: AdminAccount[] = [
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

export function hashAdminPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(`${PASSWORD_SALT}:${password}`)
    .digest("hex");
}

export function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function signAdminSession(payload: {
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

export function verifyAdminSession(token: string | undefined): AdminUser | null {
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

export function getAdminFromRequest(req: NextRequest): AdminUser | null {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSession(token);
}
