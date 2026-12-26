import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  ADMIN_COOKIE_NAME,
  createPasswordSessionToken,
  isPasswordAuthConfigured,
  verifyAdminPassword,
} from "@/lib/cms/auth";
import {
  checkRateLimit,
  getClientIp,
  recordRateLimitHit,
  resetRateLimit,
} from "@/lib/security/rate-limit";

const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const supabaseLoginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(request: Request) {
  const rateKey = `admin-login:${getClientIp(request)}`;
  const rate = checkRateLimit(rateKey, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu banyak percobaan login. Silakan coba lagi dalam ${Math.ceil(
          rate.retryAfterSeconds / 60
        )} menit.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = await request.json();

    // 1. Simple Password Auth mode (Vercel env WTK_ADMIN_PASSWORD)
    if (isPasswordAuthConfigured()) {
      const password = String(body?.password ?? "");
      if (!verifyAdminPassword(password)) {
        recordRateLimitHit(rateKey, LOGIN_WINDOW_MS);
        return NextResponse.json(
          { error: "Password admin salah. Silakan coba lagi." },
          { status: 401 }
        );
      }

      resetRateLimit(rateKey);
      const token = createPasswordSessionToken();
      const res = NextResponse.json({
        ok: true,
        mode: "password",
        role: "owner",
      });
      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    // 2. Supabase Auth mode
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Proteksi login belum diaktifkan. Atur WTK_ADMIN_PASSWORD di Vercel.",
        },
        { status: 503 }
      );
    }

    const parsed = supabaseLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase client unavailable." },
        { status: 503 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user) {
      recordRateLimitHit(rateKey, LOGIN_WINDOW_MS);
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (!adminRow) {
      recordRateLimitHit(rateKey, LOGIN_WINDOW_MS);
      await supabase.auth.signOut();
      return NextResponse.json(
        {
          error:
            "Access denied. This account is not registered in public.admin_users.",
        },
        { status: 403 }
      );
    }

    resetRateLimit(rateKey);
    return NextResponse.json({
      ok: true,
      email: data.user.email,
      role: adminRow.role,
    });
  } catch {
    return NextResponse.json(
      { error: "Malformed login request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
  return res;
}
