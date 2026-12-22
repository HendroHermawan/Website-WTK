"use client";

import { useState, useEffect, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight, Check } from "lucide-react";
import { SITE_INFO } from "@/data/homepage";
import { useCmsServices, useCmsSettings } from "@/components/cms/CmsLiveProvider";

interface InquiryModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export function InquiryModal({
  open,
  initialService,
  onClose,
}: InquiryModalProps) {
  const pathname = usePathname();
  const isId = pathname === "/id" || pathname?.startsWith("/id/");
  const cmsServices = useCmsServices();
  const cmsSettings = useCmsSettings();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    initialService ? [initialService] : []
  );
  const [brief, setBrief] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email,
          company,
          services: selectedServices,
          projectBrief: brief,
          website: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Please check your inquiry fields.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setName("");
    setEmail("");
    setCompany("");
    setSelectedServices([]);
    setBrief("");
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-[2px]"
          />

          {/* Slide-over Editorial Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto bg-bg px-6 py-8 text-ink shadow-2xl sm:px-10 sm:py-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-5">
                <p className="text-meta text-ink-muted">
                  {isId ? "Permintaan Proyek" : "Project Inquiry"} —{" "}
                  {SITE_INFO.shortName}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isId ? "Tutup form" : "Close inquiry drawer"}
                  className="inline-flex h-9 w-9 items-center justify-center border border-border text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="py-16">
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-ink bg-ink text-bg">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3
                    id="inquiry-modal-title"
                    className="mt-6 text-editorial-h2 text-ink"
                  >
                    {isId ? `Terima kasih, ${name}.` : `Thank you, ${name}.`}
                  </h3>
                  <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-secondary">
                    {isId
                      ? `Brief proyek Anda telah diterima oleh ${SITE_INFO.legalName}. Tim kami akan segera meninjau dan menghubungi Anda kembali.`
                      : `Your project brief has been submitted to ${SITE_INFO.legalName}. Our studio team will review it and follow up promptly.`}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-8 inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-transparent hover:text-ink"
                  >
                    <span>
                      {isId ? "Kembali ke Halaman" : "Return to Page"}
                    </span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <h3
                      id="inquiry-modal-title"
                      className="text-editorial-h2 text-ink"
                    >
                      {isId ? "Mulai Proyek" : "Start a Project"}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {isId
                        ? "Bagikan gambaran singkat kebutuhan Anda. Tim studio kami akan segera merespons dengan langkah selanjutnya."
                        : "Share an overview of your initiative. Our studio team will respond with next steps."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="text-meta block text-ink-muted"
                      >
                        {isId ? "Nama Lengkap *" : "Full Name *"}
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isId ? "Nama Anda" : "Your name"}
                        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="text-meta block text-ink-muted"
                      >
                        {isId ? "Email Bisnis *" : "Business Email *"}
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          isId ? "nama@perusahaan.com" : "name@company.com"
                        }
                        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-company"
                      className="text-meta block text-ink-muted"
                    >
                      {isId
                        ? "Perusahaan / Institusi"
                        : "Company / Organization"}
                    </label>
                    <input
                      id="inq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={
                        isId
                          ? "Nama perusahaan atau organisasi"
                          : "Organization name"
                      }
                      className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="text-meta text-ink-muted">
                      {isId
                        ? "Layanan yang Diminati"
                        : "Services of Interest"}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cmsServices.map((service) => {
                        const active = selectedServices.includes(service.title);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.title)}
                            className={`border px-3 py-1.5 text-xs transition-colors ${
                              active
                                ? "border-ink bg-ink text-bg"
                                : "border-border bg-transparent text-ink-secondary hover:border-ink hover:text-ink"
                            }`}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-brief"
                      className="text-meta block text-ink-muted"
                    >
                      {isId ? "Ringkasan Proyek *" : "Project Overview *"}
                    </label>
                    <textarea
                      id="inq-brief"
                      required
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={
                        isId
                          ? "Ceritakan tujuan, ruang lingkup, dan jadwal ideal proyek Anda..."
                          : "Tell us about your goals, scope, and ideal timeline..."
                      }
                      className="mt-2 w-full resize-none border border-border bg-surface-elevated p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>

                  {/* Hidden honeypot field for spam protection */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {errorMsg ? (
                    <p className="border border-error/40 bg-error/5 px-3.5 py-2.5 text-xs text-error">
                      {errorMsg}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-between border border-ink bg-ink px-6 py-4 text-sm font-medium text-bg transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
                  >
                    <span>
                      {submitting
                        ? isId
                          ? "Mengirim Permintaan..."
                          : "Sending Inquiry..."
                        : isId
                        ? "Kirim Permintaan Proyek"
                        : "Send Project Inquiry"}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-10 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
              {isId ? "Langsung" : "Direct"}: {cmsSettings.email || SITE_INFO.email}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
