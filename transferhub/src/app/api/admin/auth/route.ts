import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  DEMO_ADMIN,
  adminCredentialsSchema,
  createCsrfToken,
  rateLimit,
  signAdminToken,
  verifyPassword,
  sanitizeText,
} from "@/lib/auth";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const rl = rateLimit(`admin-login:${ip}`, 10, 60_000);
  if (!rl.ok) {
    return NextResponse.json({ error: "Too many login attempts" }, { status: 429 });
  }

  try {
    const body = await request.json();
    const csrfHeader = request.headers.get("x-csrf-token");
    const cookieStore = await cookies();
    const csrfCookie = cookieStore.get("th_csrf")?.value;
    if (!csrfHeader || !csrfCookie || csrfHeader !== csrfCookie) {
      return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
    }

    const parsed = adminCredentialsSchema.safeParse({
      email: sanitizeText(String(body.email || ""), 120),
      password: String(body.password || ""),
    });
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials payload" }, { status: 400 });
    }

    const { email, password } = parsed.data;
    if (email.toLowerCase() !== DEMO_ADMIN.email.toLowerCase()) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }
    if (!verifyPassword(password, DEMO_ADMIN.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = await signAdminToken({
      sub: DEMO_ADMIN.id,
      email: DEMO_ADMIN.email,
      role: DEMO_ADMIN.role,
    });

    const res = NextResponse.json({
      ok: true,
      user: {
        id: DEMO_ADMIN.id,
        email: DEMO_ADMIN.email,
        name: DEMO_ADMIN.name,
        role: DEMO_ADMIN.role,
      },
    });
    res.cookies.set("th_admin", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch (error) {
    console.error("[admin/login]", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}

export async function GET() {
  const token = createCsrfToken();
  const res = NextResponse.json({ csrfToken: token });
  res.cookies.set("th_csrf", token, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("th_admin", "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
