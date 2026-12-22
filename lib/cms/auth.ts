import crypto from "node:crypto";
import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const ADMIN_COOKIE_NAME = "wtk_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionResult {
  configured: boolean;
  authenticated: boolean;
  isAdmin: boolean;
  authMode?: "password" | "supabase" | "open";
  userId?: string;
  email?: string;
  role?: string;
}

export function isPasswordAuthConfigured(): boolean {
  return Boolean(process.env.WTK_ADMIN_PASSWORD && process.env.WTK_ADMIN_PASSWORD.trim().length >= 6);
}

function getSigningSecret(): string {
  const pwd = (process.env.WTK_ADMIN_PASSWORD || "").trim();
  const salt = process.env.BLOB_READ_WRITE_TOKEN || "wtk-admin-session-v1";
  return crypto.createHash("sha256").update(`${pwd}:${salt}`).digest("hex");
}

export function verifyAdminPassword(input: string): boolean {
  const expected = (process.env.WTK_ADMIN_PASSWORD || "").trim();
  if (!expected) return false;
  const a = Buffer.from(input.trim(), "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createPasswordSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `wtk-admin.${exp}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyPasswordSessionToken(token: string | undefined): boolean {
  if (!token || !isPasswordAuthConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "wtk-admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${parts[0]}.${parts[1]}`)
    .digest("hex");

  const a = Buffer.from(parts[2], "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Server-side admin guard.
 * 1. When WTK_ADMIN_PASSWORD is set: enforces signed HttpOnly cookie login.
 * 2. Else when Supabase is configured: enforces Supabase Auth + public.admin_users.
 * 3. Else: open local/preview mode (configured=false).
 */
export async function getAdminSession(): Promise<AdminSessionResult> {
  if (isPasswordAuthConfigured()) {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    const valid = verifyPasswordSessionToken(token);
    return {
      configured: true,
      authenticated: valid,
      isAdmin: valid,
      authMode: "password",
      email: valid ? "admin@warnatimurkreasindo.com" : undefined,
      role: valid ? "owner" : undefined,
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
      authMode: "open",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
      authMode: "open",
    };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      configured: true,
      authenticated: false,
      isAdmin: false,
      authMode: "supabase",
    };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id, email, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    return {
      configured: true,
      authenticated: true,
      isAdmin: false,
      authMode: "supabase",
      userId: user.id,
      email: user.email,
    };
  }

  return {
    configured: true,
    authenticated: true,
    isAdmin: true,
    authMode: "supabase",
    userId: user.id,
    email: adminRow.email,
    role: adminRow.role,
  };
}
