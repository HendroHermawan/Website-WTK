import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getAdminSnapshot } from "@/lib/cms/repository";
import { SimpleAdminEditor } from "@/components/admin/SimpleAdminEditor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Editor",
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
    <SimpleAdminEditor
      mode={snapshot.mode}
      initialProjects={snapshot.projects}
      initialServices={snapshot.services}
      initialJournal={snapshot.journal}
      initialSettings={snapshot.settings}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
          Memuat Editor Konten WTK...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
