import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getAdminSnapshot } from "@/lib/cms/repository";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  const session = await getAdminSession();

  // Strictly enforce Supabase Auth + admin_users whitelist when Supabase is configured
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    redirect("/admin/login");
  }

  const snapshot = await getAdminSnapshot();

  return (
    <AdminDashboardClient
      mode={snapshot.mode}
      adminEmail={session.email ?? null}
      initialProjects={snapshot.projects}
      initialServices={snapshot.services}
      initialJournal={snapshot.journal}
      initialSettings={snapshot.settings}
      initialMedia={snapshot.media}
      initialInquiries={snapshot.inquiries}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
          Loading WTK CMS...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
