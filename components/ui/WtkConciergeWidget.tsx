"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type Locale = "id" | "en";

interface ChatItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedAction?: "open_brief" | "download_compro" | "whatsapp" | null;
  links?: Array<{ label: string; href: string }>;
}

const SERVICE_OPTIONS = [
  "Brand & Identity",
  "Sustainability / Annual Report",
  "Corporate Film & Photography",
  "Exhibition Booth & Spatial",
  "Book & Calendar Publishing",
];

const COPY = {
  id: {
    pill: "WTK Concierge",
    subtitle: "Asisten Kreatif 24/7 · PT Warna Timur Kreasindo",
    greeting:
      "Halo! Saya asisten virtual PT Warna Timur Kreasindo (WTK). Saya bisa bantu jelaskan layanan, portofolio 36+ korporasi, legalitas PKP, Company Profile PDF, atau langsung mencatat Project Brief Anda.",
    placeholder: "Tanya layanan, portofolio, atau estimasi proyek...",
    starters: [
      "Layanan & portofolio WTK",
      "Legalitas PKP & KBLI tender",
      "Unduh Company Profile PDF",
      "Saya ingin kirim Project Brief",
    ],
    openBriefCta: "Isi Project Brief Cepat",
    briefTitle: "Kirim Project Brief ke Tim WTK",
    briefDesc:
      "Tersimpan langsung ke sistem kami & notifikasi ke hello@warnatimur.com.",
    fullName: "Nama Lengkap *",
    email: "Email Perusahaan / Aktif *",
    company: "Perusahaan / Institusi",
    servicesLabel: "Layanan yang Dibutuhkan",
    briefLabel: "Ringkasan Kebutuhan & Target Jadwal *",
    briefPlaceholder:
      "Contoh: Pembuatan Sustainability Report 2026 / Booth pameran 6x6m di JCC bulan depan...",
    submitBrief: "Kirim Project Brief",
    submitting: "Mengirim...",
    backToChat: "Kembali ke Chat",
    briefSuccessTitle: "Project Brief Terkirim!",
    briefSuccessBody:
      "Terima kasih. Tim WTK akan meninjau brief Anda dan menghubungi kembali dalam 1–2 hari kerja.",
    waDirect: "Atau chat langsung via WhatsApp",
  },
  en: {
    pill: "WTK Concierge",
    subtitle: "24/7 Creative Concierge · PT Warna Timur Kreasindo",
    greeting:
      "Hello! I'm the virtual concierge for PT Warna Timur Kreasindo (WTK). I can help with our 4 service pillars, 36+ corporate portfolio, PKP/procurement readiness, Company Profile PDF, or capture your Project Brief right here.",
    placeholder: "Ask about services, portfolio, or project scope...",
    starters: [
      "WTK services & portfolio",
      "Legal / PKP & procurement",
      "Download Company Profile PDF",
      "I want to submit a Project Brief",
    ],
    openBriefCta: "Quick Project Brief Form",
    briefTitle: "Send a Project Brief to WTK",
    briefDesc:
      "Delivered directly to our studio & hello@warnatimur.com for fast follow-up.",
    fullName: "Full Name *",
    email: "Work Email *",
    company: "Company / Organization",
    servicesLabel: "Services Needed",
    briefLabel: "Project Summary & Target Timeline *",
    briefPlaceholder:
      "Example: ESG Sustainability Report, 6x6m exhibition booth in Jakarta, or corporate documentary film...",
    submitBrief: "Submit Project Brief",
    submitting: "Sending...",
    backToChat: "Back to Chat",
    briefSuccessTitle: "Project Brief Received!",
    briefSuccessBody:
      "Thank you. Our team will review your brief and respond within 1–2 business days.",
    waDirect: "Or chat directly on WhatsApp",
  },
} as const;

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={i} className="block">
        {parts.map((part, j) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={j} className="font-semibold text-white">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export function WtkConciergeWidget() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isAdmin = pathname?.startsWith("/admin");

  const defaultLocale: Locale = pathname?.startsWith("/en") ? "en" : "id";
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"chat" | "brief">("chat");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([
    {
      id: "welcome",
      role: "assistant",
      content: COPY[defaultLocale].greeting,
    },
  ]);

  // Brief form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [projectBrief, setProjectBrief] = useState("");
  const [briefSubmitting, setBriefSubmitting] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [briefSent, setBriefSent] = useState(false);

  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nextLocale: Locale = pathname?.startsWith("/en") ? "en" : "id";
    setLocale(nextLocale);
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === "welcome"
        ? [{ id: "welcome", role: "assistant", content: COPY[nextLocale].greeting }]
        : prev
    );
  }, [pathname]);

  useEffect(() => {
    if (open && mode === "chat") {
      listEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, mode, loading]);

  if (isAdmin) return null;

  const t = COPY[locale];

  const handleToggleLocale = (next: Locale) => {
    setLocale(next);
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === "welcome"
        ? [{ id: "welcome", role: "assistant", content: COPY[next].greeting }]
        : prev
    );
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userItem: ChatItem = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userItem];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const payloadMessages = nextMessages
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: payloadMessages,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal terhubung ke asisten.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          suggestedAction: data.suggestedAction ?? null,
          links: Array.isArray(data.links) ? data.links : undefined,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            err instanceof Error
              ? err.message
              : locale === "en"
                ? "Unable to connect right now. Please contact us via WhatsApp (+62 813-8433-3404)."
                : "Koneksi sedang sibuk. Silakan hubungi tim kami langsung via WhatsApp (+62 813-8433-3404).",
          suggestedAction: "whatsapp",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmitBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    setBriefError(null);

    if (fullName.trim().length < 2 || !email.includes("@") || projectBrief.trim().length < 10) {
      setBriefError(
        locale === "en"
          ? "Please fill in your name, a valid email, and at least 10 characters for your project summary."
          : "Mohon isi nama lengkap, email valid, dan ringkasan proyek minimal 10 karakter."
      );
      return;
    }

    setBriefSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          services: selectedServices,
          projectBrief: `[Via WTK AI Concierge]\n${projectBrief.trim()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim Project Brief.");
      }
      setBriefSent(true);
      setFullName("");
      setEmail("");
      setCompany("");
      setSelectedServices([]);
      setProjectBrief("");
    } catch (err) {
      setBriefError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan. Silakan coba lagi atau hubungi WhatsApp kami."
      );
    } finally {
      setBriefSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {open ? (
          <motion.section
            key="wtk-concierge-panel"
            aria-label="WTK AI Creative Concierge"
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={
              prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[min(560px,calc(100vh-110px))] w-[min(390px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141413]/98 text-[#F7F5EF] shadow-[0_24px_70px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1B1B19] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#141413]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold leading-tight text-white">
                    {t.pill}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.04em] text-white/60">
                    {t.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="inline-flex rounded-full border border-white/15 bg-black/30 p-0.5 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => handleToggleLocale("id")}
                    className={`rounded-full px-2 py-0.5 transition-colors ${
                      locale === "id"
                        ? "bg-accent font-semibold text-[#141413]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleLocale("en")}
                    className={`rounded-full px-2 py-0.5 transition-colors ${
                      locale === "en"
                        ? "bg-accent font-semibold text-[#141413]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    EN
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup WTK Concierge"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {mode === "chat" ? (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {messages.map((item) => (
                    <div
                      key={item.id}
                      className={`flex flex-col ${
                        item.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] space-y-1.5 rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          item.role === "user"
                            ? "rounded-br-sm bg-accent font-medium text-[#141413]"
                            : "rounded-bl-sm border border-white/10 bg-[#1F1F1D] text-white/90"
                        }`}
                      >
                        {item.role === "user"
                          ? item.content
                          : renderFormattedText(item.content)}
                      </div>

                      {item.role === "assistant" &&
                      (item.links?.length || item.suggestedAction === "open_brief") ? (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.suggestedAction === "open_brief" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setBriefSent(false);
                                setBriefError(null);
                                setMode("brief");
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 font-mono text-[11px] font-semibold text-[#141413] transition-opacity hover:opacity-90"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              {t.openBriefCta}
                            </button>
                          ) : null}
                          {item.links?.map((link) => {
                            const external = link.href.startsWith("http");
                            return external ? (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white/85 transition-colors hover:border-accent hover:text-accent"
                              >
                                {link.label}
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white/85 transition-colors hover:border-accent hover:text-accent"
                              >
                                {link.label}
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  ))}

                  {messages.length === 1 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {t.starters.map((starter) => (
                        <button
                          key={starter}
                          type="button"
                          onClick={() => {
                            if (/brief/i.test(starter)) {
                              setBriefSent(false);
                              setBriefError(null);
                              setMode("brief");
                            } else {
                              void sendMessage(starter);
                            }
                          }}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-left text-xs text-white/85 transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
                        >
                          {starter}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {loading ? (
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#1F1F1D] px-3.5 py-2 text-xs text-white/70">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                      {locale === "en" ? "Thinking..." : "Menyiapkan jawaban..."}
                    </div>
                  ) : null}
                  <div ref={listEndRef} />
                </div>

                {/* Chat Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendMessage(input);
                  }}
                  className="border-t border-white/10 bg-[#181816] p-3"
                >
                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#111110] px-3 py-1.5 focus-within:border-accent">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t.placeholder}
                      disabled={loading}
                      className="flex-1 bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={loading || !input.trim()}
                      aria-label="Kirim pesan"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#141413] transition-opacity disabled:opacity-40"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1">
                    <button
                      type="button"
                      onClick={() => {
                        setBriefSent(false);
                        setBriefError(null);
                        setMode("brief");
                      }}
                      className="font-mono text-[10px] uppercase tracking-[0.06em] text-accent hover:underline"
                    >
                      + {t.openBriefCta}
                    </button>
                    <a
                      href="https://wa.me/6281384333404"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] text-white/55 hover:text-white"
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </form>
              </>
            ) : (
              /* Project Brief Mode */
              <div className="flex-1 overflow-y-auto px-4 py-4">
                <button
                  type="button"
                  onClick={() => setMode("chat")}
                  className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-white/60 hover:text-accent"
                >
                  ← {t.backToChat}
                </button>

                {briefSent ? (
                  <div className="space-y-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-center">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-accent" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {t.briefSuccessTitle}
                    </h3>
                    <p className="text-xs leading-relaxed text-white/80">
                      {t.briefSuccessBody}
                    </p>
                    <a
                      href="https://wa.me/6281384333404"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-[#141413]"
                    >
                      {t.waDirect}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitBrief} className="space-y-3">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        {t.briefTitle}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-white/60">
                        {t.briefDesc}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.fullName}
                        className="w-full rounded-lg border border-white/15 bg-[#111110] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.email}
                        className="w-full rounded-lg border border-white/15 bg-[#111110] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                      />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.company}
                        className="w-full rounded-lg border border-white/15 bg-[#111110] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-white/60">
                        {t.servicesLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SERVICE_OPTIONS.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                                active
                                  ? "border-accent bg-accent font-medium text-[#141413]"
                                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35"
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.06em] text-white/60">
                        {t.briefLabel}
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={projectBrief}
                        onChange={(e) => setProjectBrief(e.target.value)}
                        placeholder={t.briefPlaceholder}
                        className="w-full rounded-lg border border-white/15 bg-[#111110] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                      />
                    </div>

                    {briefError ? (
                      <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-[11px] text-red-200">
                        {briefError}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={briefSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#141413] transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {briefSubmitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          {t.submitting}
                        </>
                      ) : (
                        t.submitBrief
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Tutup WTK Concierge" : "Buka WTK Concierge"}
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141413] py-2 pl-2.5 pr-4 text-xs font-medium text-[#F7F5EF] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.55)] transition-all hover:border-accent/60 hover:bg-[#1C1C1A] active:scale-95"
      >
        <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#141413]">
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageSquare className="h-4 w-4" />
          )}
          {!open ? (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#141413] bg-emerald-400" />
          ) : null}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
          {t.pill}
        </span>
      </button>
    </div>
  );
}
