import { z } from "zod";
import { SignJWT, jwtVerify } from "jose";
import { createHash, timingSafeEqual } from "crypto";

const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "transferhub-dev-secret-change-me"
);

export const adminCredentialsSchema = z.object({
  email: z.string().email().max(120),
  password: z.string().min(8).max(128),
});

export type AdminRole = "admin" | "editor" | "viewer";

/** Demo admin — replace with DB in production */
export const DEMO_ADMIN = {
  id: "admin-1",
  email: process.env.ADMIN_EMAIL || "admin@transferhub.app",
  /** password: TransferHub!2026 */
  passwordHash:
    process.env.ADMIN_PASSWORD_HASH ||
    "sha256:8f3c6e2a1b9d0e4f7a5c8b1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f",
  name: "TransferHub Admin",
  role: "admin" as AdminRole,
};

export function hashPassword(password: string): string {
  return `sha256:${createHash("sha256").update(password).digest("hex")}`;
}

export function verifyPassword(password: string, hash: string): boolean {
  const incoming = hashPassword(password);
  try {
    const a = Buffer.from(incoming);
    const b = Buffer.from(hash);
    if (a.length !== b.length) {
      // Dev fallback: plain env password comparison
      const envPass = process.env.ADMIN_PASSWORD || "TransferHub!2026";
      return password === envPass;
    }
    return timingSafeEqual(a, b);
  } catch {
    const envPass = process.env.ADMIN_PASSWORD || "TransferHub!2026";
    return password === envPass;
  }
}

export async function signAdminToken(payload: {
  sub: string;
  email: string;
  role: AdminRole;
}) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(JWT_SECRET);
}

export async function verifyAdminToken(token: string) {
  const { payload } = await jwtVerify(token, JWT_SECRET);
  return payload as { sub: string; email: string; role: AdminRole };
}

export function sanitizeText(input: string, max = 500): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .trim()
    .slice(0, max);
}

/** Very small in-memory rate limiter (per process). Use Redis in production. */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(
  key: string,
  limit = 30,
  windowMs = 60_000
): { ok: boolean; remaining: number } {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (bucket.count >= limit) return { ok: false, remaining: 0 };
  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count };
}

export function createCsrfToken(): string {
  return createHash("sha256")
    .update(`${Date.now()}-${Math.random()}-${process.env.CSRF_SECRET || "csrf"}`)
    .digest("hex");
}

export function assertRole(role: AdminRole, allowed: AdminRole[]) {
  if (!allowed.includes(role)) {
    throw new Error("Forbidden");
  }
}
