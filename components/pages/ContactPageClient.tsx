"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SITE_INFO } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import {
  useCmsHomepage,
  useCmsServices,
  useCmsSettings,
} from "@/components/cms/CmsLiveProvider";

export function ContactPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const isId = locale === "id";
  const cmsSettings = useCmsSettings();
  const cmsServices = useCmsServices();
  const hp = useCmsHomepage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [brief, setBrief] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <PageShell locale={locale}>
      {() => (
        <section className="pt-[118px] pb-24 md:pt-[142px] md:pb-32">
          <Container>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                <span className="text-meta text-ink-secondary">
                  {isId ? "KONTAK — MULAI PROYEK" : "CONTACT — START A PROJECT"}
                </span>
              </div>
              <h1 className="text-display-xl mt-7 max-w-[14ch] text-ink">
                {hp.contactHeadline ||
                  (isId
                    ? "PUNYA IDE MENARIK? MARI WUJUDKAN."
                    : "HAVE A GOOD IDEA? LET'S MAKE IT HAPPEN.")}
              </h1>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left — Studio Contact Details */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-[28px] border border-border bg-surface-elevated p-7">
                  <p className="text-meta text-ink-muted">
                    {isId ? "KONTAK LANGSUNG" : "DIRECT CONTACT"}
                  </p>
                  <div className="mt-5 space-y-4 text-sm text-ink-secondary">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        Email
                      </p>
                      <p className="mt-1 text-base font-medium text-ink">
                        {cmsSettings.email}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        {isId ? "Telepon / WhatsApp" : "Phone / WhatsApp"}
                      </p>
                      <p className="mt-1 text-base text-ink">
                        {cmsSettings.phone}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        {isId ? "Alamat Studio" : "Studio Address"}
                      </p>
                      <p className="mt-1 leading-relaxed text-ink">
                        {cmsSettings.address}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        {isId ? "Jam Operasional" : "Operating Hours"}
                      </p>
                      <p className="mt-1 text-ink">
                        {cmsSettings.operatingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right — Working Project Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="rounded-[28px] border border-border bg-surface-elevated p-7 sm:p-10">
                  {submitted ? (
                    <div className="py-10">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink">
                        <Check className="h-5 w-5" />
                      </span>
                      <h2 className="text-editorial-h2 mt-6 text-ink">
                        {isId ? `Terima kasih, ${name}.` : `Thank you, ${name}.`}
                      </h2>
                      <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
                        {isId
                          ? `Permintaan proyek Anda telah dikirim ke ${SITE_INFO.legalName}. Tim kami akan meninjau brief Anda dan segera menghubungi kembali.`
                          : `Your project inquiry has been submitted to ${SITE_INFO.legalName}. Our team will review your brief and follow up promptly.`}
                      </p>
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                          href={`https://wa.me/${(cmsSettings.phone || "6281384333404").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `Halo WTK, saya ${name}${company ? ` (${company})` : ""}.\nEmail: ${email}${selectedServices.length ? `\nLayanan: ${selectedServices.join(", ")}` : ""}\n\nBrief Proyek:\n${brief}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#171717] transition-opacity hover:opacity-90"
                        >
                          {isId
                            ? "Lanjutkan via WhatsApp"
                            : "Continue via WhatsApp"}
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setName("");
                            setEmail("");
                            setCompany("");
                            setSelectedServices([]);
                            setBrief("");
                            setSubmitted(false);
                          }}
                          className="rounded-full bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg"
                        >
                          {isId ? "Kirim Pertanyaan Lain" : "Send Another Inquiry"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="text-meta block text-ink-muted"
                          >
                            {isId ? "Nama Lengkap *" : "Full Name *"}
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={isId ? "Nama lengkap Anda" : "Your full name"}
                            className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="text-meta block text-ink-muted"
                          >
                            {isId ? "Email Bisnis *" : "Business Email *"}
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={
                              isId ? "nama@perusahaan.com" : "name@company.com"
                            }
                            className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="text-meta block text-ink-muted"
                        >
                          {isId
                            ? "Perusahaan / Institusi"
                            : "Company / Organization"}
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={
                            isId
                              ? "Nama perusahaan atau organisasi"
                              : "Organization name"
                          }
                          className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                        />
                      </div>

                      <div>
                        <p className="text-meta text-ink-muted">
                          {isId ? "Layanan yang Dibutuhkan" : "Disciplines Needed"}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {cmsServices.map((service) => {
                            const active = selectedServices.includes(
                              service.title
                            );
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => toggleService(service.title)}
                                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                                  active
                                    ? "border-ink bg-ink text-bg font-semibold"
                                    : "border-border bg-bg text-ink-secondary hover:border-ink hover:text-ink"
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
                          htmlFor="contact-brief"
                          className="text-meta block text-ink-muted"
                        >
                          {isId ? "Ringkasan Proyek *" : "Project Overview *"}
                        </label>
                        <textarea
                          id="contact-brief"
                          required
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder={
                            isId
                              ? "Ceritakan visi, ruang lingkup, dan jadwal proyek Anda..."
                              : "Tell us about your vision, scope, and timeline..."
                          }
                          className="mt-2 w-full resize-none rounded-2xl border border-border bg-bg p-4 text-sm text-ink focus:border-ink focus:outline-none"
                        />
                      </div>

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
                        <p className="rounded-xl border border-error/40 bg-error/5 px-4 py-2.5 text-xs text-error">
                          {errorMsg}
                        </p>
                      ) : null}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex w-full items-center justify-between rounded-full bg-ink py-2.5 pl-6 pr-2.5 text-sm font-semibold text-bg transition-colors hover:bg-ink/90 disabled:opacity-50"
                      >
                        <span>
                          {submitting
                            ? isId
                              ? "Mengirim Permintaan Proyek..."
                              : "Sending Project Inquiry..."
                            : isId
                            ? "Kirim Permintaan Proyek"
                            : "Send Project Inquiry"}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}
    </PageShell>
  );
}
