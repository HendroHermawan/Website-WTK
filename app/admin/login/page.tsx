import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isPasswordAuthConfigured } from "@/lib/cms/auth";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <AdminLoginClient
      supabaseConfigured={isSupabaseConfigured()}
      passwordAuthConfigured={isPasswordAuthConfigured()}
    />
  );
}
