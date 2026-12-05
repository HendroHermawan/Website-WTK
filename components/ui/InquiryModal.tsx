"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight, Check } from "lucide-react";
import { SERVICES_LIST, SITE_INFO } from "@/data/homepage";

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
                  Project Inquiry — {SITE_INFO.shortName}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inquiry drawer"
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
                    Thank you, {name}.
                  </h3>
                  <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-secondary">
                    Your project brief preview has been recorded locally for this
                    design review. Once backend integration (Supabase) is
                    activated in the next phase, inquiries will be routed
                    directly to {SITE_INFO.legalName}.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-8 inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-transparent hover:text-ink"
                  >
                    <span>Return to Homepage</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <h3
                      id="inquiry-modal-title"
                      className="text-editorial-h2 text-ink"
                    >
                      Start a Project
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      Share an overview of your initiative. Our studio team will
                      respond with next steps.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="text-meta block text-ink-muted"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="text-meta block text-ink-muted"
                      >
                        Business Email *
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-company"
                      className="text-meta block text-ink-muted"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="inq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="text-meta text-ink-muted">
                      Services of Interest
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SERVICES_LIST.map((service) => {
                        const active = selectedServices.includes(service.title);
                        return (
                          <button
                            key={service.index}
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
                      Project Overview *
                    </label>
                    <textarea
                      id="inq-brief"
                      required
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell us about your goals, scope, and ideal timeline..."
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
                      {submitting ? "Sending Inquiry..." : "Send Project Inquiry"}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-10 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
              Direct: {SITE_INFO.email}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
