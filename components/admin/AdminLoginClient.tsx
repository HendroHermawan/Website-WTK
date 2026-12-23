"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck, AlertCircle } from "lucide-react";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
  passwordAuthConfigured?: boolean;
}

export function AdminLoginClient({
  supabaseConfigured,
  passwordAuthConfigured = false,
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const authEnabled = passwordAuthConfigured || supabaseConfigured;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          passwordAuthConfigured ? { password } : { email, password }
        ),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa kembali password Anda.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-bg px-5 py-10 text-ink sm:px-10">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between border-b border-border pb-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-lg font-semibold tracking-[-0.04em]">WTK</span>
          <span className="h-4 w-px bg-border" />
          <span className="text-meta text-ink-muted">Admin CMS</span>
        </Link>
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary hover:text-ink"
        >
          ← Kembali ke Website
        </Link>
      </header>

      <main className="mx-auto my-12 w-full max-w-md">
        <div className="rounded-[24px] border border-border bg-surface-elevated p-7 sm:p-10">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="text-meta text-ink-muted">Masuk Admin</span>
            <Lock className="h-4 w-4 text-ink-muted" />
          </div>

          <h1 className="mt-6 text-2xl font-medium tracking-[-0.025em] text-ink">
            PT Warna Timur Kreasindo
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Portal pengelolaan konten website khusus administrator resmi WTK.
          </p>

          {!authEnabled ? (
            <div className="mt-6 rounded-2xl border border-border bg-surface p-4 text-xs leading-relaxed text-ink-secondary">
              <div className="flex items-center gap-2 font-mono uppercase tracking-[0.08em] text-ink">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Mode Terbuka (Belum Dikunci Password)</span>
              </div>
              <p className="mt-2">
                Tambahkan environment variable{" "}
                <code className="font-mono text-ink">WTK_ADMIN_PASSWORD</code>{" "}
                di Vercel untuk mengaktifkan login admin.
              </p>
              <Link
                href="/admin"
                className="mt-4 inline-flex w-full items-center justify-between rounded-full border border-ink bg-ink px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg transition-colors hover:bg-transparent hover:text-ink"
              >
                <span>Buka Editor Admin</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {error ? (
              <div className="flex items-start gap-2 rounded-xl border border-error/40 bg-error/5 p-3 text-xs text-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}

            {!passwordAuthConfigured ? (
              <div>
                <label
                  htmlFor="admin-email"
                  className="text-meta block text-ink-muted"
                >
                  Email Admin
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  disabled={!authEnabled || loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@warnatimurkreasindo.com"
                  className="mt-2 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none disabled:opacity-50"
                />
              </div>
            ) : null}

            <div>
              <label
                htmlFor="admin-password"
                className="text-meta block text-ink-muted"
              >
                Password Admin
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoFocus={passwordAuthConfigured}
                disabled={!authEnabled || loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                className="mt-2 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!authEnabled || loading}
              className="inline-flex w-full items-center justify-between rounded-full border border-ink bg-ink px-5 py-3.5 text-sm font-medium text-bg transition-colors hover:border-accent hover:bg-accent hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>{loading ? "Memverifikasi..." : "Masuk ke Dashboard"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
        Dilindungi Sesi Terenkripsi HttpOnly · PT Warna Timur Kreasindo
      </footer>
    </div>
  );
}
