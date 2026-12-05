"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck, AlertCircle } from "lucide-react";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
}

export function AdminLoginClient({
  supabaseConfigured,
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-bg px-5 py-10 text-ink sm:px-10">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between border-b border-border pb-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-lg font-semibold tracking-[-0.04em]">WTK</span>
          <span className="h-4 w-px bg-border" />
          <span className="text-meta text-ink-muted">CMS Administration</span>
        </Link>
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary hover:text-ink"
        >
          ← Back to Website
        </Link>
      </header>

      <main className="mx-auto my-12 w-full max-w-md">
        <div className="border border-border bg-surface-elevated p-7 sm:p-10">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="text-meta text-ink-muted">Admin Sign In</span>
            <Lock className="h-4 w-4 text-ink-muted" />
          </div>

          <h1 className="mt-6 text-2xl font-medium tracking-[-0.025em] text-ink">
            PT Warna Timur Kreasindo
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Restricted content management portal for authorized WTK
            administrators.
          </p>

          {!supabaseConfigured ? (
            <div className="mt-6 border border-border bg-surface p-4 text-xs leading-relaxed text-ink-secondary">
              <div className="flex items-center gap-2 font-mono uppercase tracking-[0.08em] text-ink">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Supabase Not Connected (Demo Fallback Active)</span>
              </div>
              <p className="mt-2">
                Add <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                <code className="font-mono text-ink">.env.local</code> and run{" "}
                <code className="font-mono text-ink">supabase/migrations/001_wtk_cms.sql</code> to
                enable live authentication.
              </p>
              <Link
                href="/admin"
                className="mt-4 inline-flex w-full items-center justify-between border border-ink bg-ink px-4 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg transition-colors hover:bg-transparent hover:text-ink"
              >
                <span>Open CMS in Demo Preview Mode</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {error ? (
              <div className="flex items-start gap-2 border border-error/40 bg-error/5 p-3 text-xs text-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}

            <div>
              <label
                htmlFor="admin-email"
                className="text-meta block text-ink-muted"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                disabled={!supabaseConfigured || loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@wtk-studio.com"
                className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="text-meta block text-ink-muted"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                disabled={!supabaseConfigured || loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!supabaseConfigured || loading}
              className="inline-flex w-full items-center justify-between border border-ink bg-ink px-5 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
        Protected by Supabase Auth &amp; PostgreSQL Row Level Security (RLS)
      </footer>
    </div>
  );
}
