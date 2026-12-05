import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export interface AdminSessionResult {
  configured: boolean;
  authenticated: boolean;
  isAdmin: boolean;
  userId?: string;
  email?: string;
  role?: string;
}

/**
 * Server-side admin guard.
 * - When Supabase IS configured: strictly checks Supabase Auth session AND membership in public.admin_users.
 * - When Supabase is NOT configured: reports configured=false so UI can enter safe Demo Preview mode.
 */
export async function getAdminSession(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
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
      userId: user.id,
      email: user.email,
    };
  }

  return {
    configured: true,
    authenticated: true,
    isAdmin: true,
    userId: user.id,
    email: adminRow.email,
    role: adminRow.role,
  };
}
