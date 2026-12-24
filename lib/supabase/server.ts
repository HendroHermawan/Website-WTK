import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";

let cachedAdminClient: {
  client: SupabaseClient;
  expiresAtMs: number;
} | null = null;

/**
 * Stateless public client (no cookies) for fast public reads of published CMS content.
 */
export function createSupabasePublicClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const { url, anonKey } = getSupabaseEnv();
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Server-side authenticated admin client for /admin & /api/admin routes.
 * Supports:
 * 1. SUPABASE_SERVICE_ROLE_KEY (if provided)
 * 2. Dedicated SUPABASE_CMS_ADMIN_EMAIL + SUPABASE_CMS_ADMIN_PASSWORD (strict RLS compatible)
 * 3. Fallback to cookie-based createSupabaseServerClient()
 */
export async function createSupabaseAdminClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { url, anonKey } = getSupabaseEnv();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  if (serviceRoleKey) {
    return createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  const adminEmail = process.env.SUPABASE_CMS_ADMIN_EMAIL?.trim() || "";
  const adminPassword = process.env.SUPABASE_CMS_ADMIN_PASSWORD?.trim() || "";
  if (adminEmail && adminPassword) {
    if (cachedAdminClient && Date.now() < cachedAdminClient.expiresAtMs) {
      return cachedAdminClient.client;
    }

    const client = createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await client.auth.signInWithPassword({
      email: adminEmail,
      password: adminPassword,
    });

    if (error || !data.session) {
      console.error("Supabase CMS admin sign-in failed:", error?.message);
      return null;
    }

    const expiresAtMs = data.session.expires_at
      ? data.session.expires_at * 1000 - 60_000
      : Date.now() + 45 * 60_000;

    cachedAdminClient = { client, expiresAtMs };
    return client;
  }

  return createSupabaseServerClient();
}

/**
 * Authenticated server client using HTTP-only cookies for /admin & /api/admin routes.
 */
export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const { url, anonKey } = getSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot mutate cookies directly; handled in route handlers/middleware
        }
      },
    },
  });
}
