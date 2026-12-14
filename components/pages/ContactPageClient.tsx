"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SITE_INFO } from "@/data/homepage";
import {
  useCmsHomepage,
  useCmsServices,
  useCmsSettings,
} from "@/components/cms/CmsLiveProvider";

export function ContactPageClient() {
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
    <PageShell>
      {() => (
        <section className="pt-[118px] pb-24 md:pt-[142px] md:pb-32">
          <Container>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                <span className="text-meta text-ink-secondary">
                  CONTACT — START A PROJECT
                </span>
              </div>
              <h1 className="text-display-xl mt-7 max-w-[14ch] text-ink">
                {hp.contactHeadline ||
                  "HAVE A GOOD IDEA? LET'S MAKE IT HAPPEN."}
              </h1>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left — Studio Contact Details */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-[28px] border border-border bg-surface-elevated p-7">
                  <p className="text-meta text-ink-muted">DIRECT CONTACT</p>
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
                        Phone / WhatsApp
                      </p>
                      <p className="mt-1 text-base text-ink">
                        {cmsSettings.phone}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        Studio Address
                      </p>
                      <p className="mt-1 leading-relaxed text-ink">
                        {cmsSettings.address}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-ink-muted">
                        Operating Hours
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
                        Thank you, {name}.
                      </h2>
                      <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
                        Your project inquiry has been submitted to{" "}
                        {SITE_INFO.legalName}. Our team will review your brief
                        and follow up promptly.
                      </p>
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
                        className="mt-7 rounded-full bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="text-meta block text-ink-muted"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="text-meta block text-ink-muted"
                          >
                            Business Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="text-meta block text-ink-muted"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organization name"
                          className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                        />
                      </div>

                      <div>
                        <p className="text-meta text-ink-muted">
                          Disciplines Needed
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
                                    ? "border-ink bg-ink text-accent"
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
                          Project Overview *
                        </label>
                        <textarea
                          id="contact-brief"
                          required
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Tell us about your vision, scope, and timeline..."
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
                            ? "Sending Project Inquiry..."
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
