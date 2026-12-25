"use client";

import { usePathname } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { ClientLogoMarquee } from "@/components/ui/ClientLogoMarquee";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { VERIFIED_CLIENTS } from "@/data/projects";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsHomepage } from "@/components/cms/CmsLiveProvider";

export function StudioPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const hp = useCmsHomepage();

  const studioTitle = [hp.studioHeadlineLine1, hp.studioHeadlineLine2]
    .filter(Boolean)
    .join(" ");
  const studioBannerImg =
    hp.studioPageImageUrl || hp.studioImageUrl || "/images/studio-about.jpg";
  const clients =
    hp.clients && hp.clients.length > 0 ? hp.clients : VERIFIED_CLIENTS;

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          <section className="pt-[118px] pb-20 md:pt-[142px] md:pb-28">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                  <span className="text-meta text-ink-secondary">
                    {locale === "id"
                      ? "TENTANG KAMI — PT WARNA TIMUR KREASINDO"
                      : "ABOUT US — PT WARNA TIMUR KREASINDO"}
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 max-w-[14ch] text-ink">
                  {studioTitle || "A CREATIVE SPACE FOR BOLD IDEAS."}
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[54ch] text-ink-secondary">
                  {hp.studioLead || dict.studioIntro.lead}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <SubtleParallax
                  offset={18}
                  className="aspect-[16/9] w-full rounded-[32px] bg-surface lg:aspect-[21/9]"
                >
                  <EditorialImage
                    src={studioBannerImg}
                    alt="PT Warna Timur Kreasindo Studio"
                    fill
                    priority
                    immediate
                    sizes="100vw"
                    containerClassName="h-full w-full"
                  />
                </SubtleParallax>
              </Reveal>

              <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-meta text-ink-muted">
                    {locale === "id" ? "01 / FILOSOFI" : "01 / PHILOSOPHY"}
                  </p>
                  <h2 className="text-editorial-h2 mt-3 text-ink">
                    {hp.studioPhilosophyHeading ||
                      "Where strategic clarity meets expressive art direction."}
                  </h2>
                </div>
                <div className="space-y-5 lg:col-span-7">
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {hp.studioBody || dict.studioIntro.body}
                  </p>
                  <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                    {(hp.studioPrinciples && hp.studioPrinciples.length > 0
                      ? hp.studioPrinciples
                      : dict.studioIntro.principles
                    ).map((p, idx) => (
                      <div
                        key={`${p.label}-${idx}`}
                        className="rounded-2xl border border-border bg-surface-elevated p-5"
                      >
                        <p className="text-meta text-ink-muted">{p.label}</p>
                        <p className="mt-2 text-sm font-medium text-ink">
                          {p.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 02 — Founder & Principal Leadership */}
              <div className="mt-20 border-t border-border pt-14">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <Reveal className="lg:col-span-5">
                    <div className="relative mx-auto max-w-[380px] overflow-hidden rounded-[26px] border border-border bg-[#111418] lg:mx-0">
                      <div className="relative aspect-[4/5] w-full overflow-hidden">
                        <EditorialImage
                          src={
                            hp.founderImageUrl ||
                            "/images/wtk/founder-hendro-hermawan.jpg"
                          }
                          alt={`${hp.founderName || "Hendro Hermawan"} — ${hp.founderRole || "Founder & Creative Director"}`}
                          fill
                          sizes="(max-width: 1024px) 90vw, 380px"
                          containerClassName="h-full w-full"
                          imageClassName="object-cover object-[50%_26%] scale-[1.16]"
                        />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08} className="lg:col-span-7">
                    <h2 className="text-editorial-h2 text-ink">
                      {hp.founderName || "Hendro Hermawan"}
                    </h2>
                    <p className="mt-1.5 inline-block rounded-full bg-accent px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#171717]">
                      {hp.founderRole || "Founder & Creative Director"}
                    </p>
                    <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink">
                      {locale === "id"
                        ? hp.founderBio1Id
                          ? `Hai, ${hp.founderBio1Id.charAt(0).toLowerCase()}${hp.founderBio1Id.slice(1)}`
                          : "Hai, nama saya Hendro Hermawan, seorang pekerja kreatif yang visioner dengan pengalaman lebih dari dua dekade dalam mengubah ide menjadi cerita visual yang memikat. Saya unggul dalam identitas merek, fotografi, serta media cetak dan digital, sekaligus secara konsisten mendorong batas-batas kreativitas."
                        : hp.founderBio1En
                          ? `Hi, ${hp.founderBio1En.charAt(0).toLowerCase()}${hp.founderBio1En.slice(1)}`
                          : "Hi, my name is Hendro Hermawan, a visionary creative practitioner with over two decades of experience transforming ideas into compelling visual stories. I specialize in brand identity, photography, print, and digital media, while consistently pushing creative boundaries."}
                    </p>
                    <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink">
                      {locale === "id"
                        ? hp.founderBio2Id ||
                          "Dengan latar belakang keahlian di bidang arsitektur dan fotografi, saya memadukan kepekaan artistik, keahlian teknis, dan tren desain kontemporer untuk menghadirkan solusi inovatif yang berdampak tinggi, menginspirasi, serta meninggalkan kesan mendalam."
                        : hp.founderBio2En ||
                          "Grounded in architecture and photography, I unite artistic sensibility, technical precision, and contemporary design craft to deliver high-impact, innovative solutions that inspire and leave a lasting impression."}
                    </p>
                  </Reveal>
                </div>
              </div>

              {/* Verified Selected Clients & Partners (Live CMS) */}
              <div className="mt-20 border-t border-border pt-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-meta text-ink-muted">
                      {locale === "id"
                        ? "03 / KLIEN & MITRA INSTITUSI KAMI"
                        : "03 / OUR CLIENTS & INSTITUTIONAL PARTNERS"}
                    </p>
                    <h2 className="text-editorial-h2 mt-3 text-ink">
                      {locale === "id"
                        ? "Dipercaya oleh institusi dan perusahaan terkemuka."
                        : "Trusted by leading institutions and enterprises."}
                    </h2>
                  </div>
                </div>

                <div className="mt-10">
                  <ClientLogoMarquee
                    clients={clients}
                    cardHeightClass="h-24"
                  />
                </div>
              </div>
            </Container>
          </section>

          <CreativeApproachSection locale={locale} />
          <ContactCtaSection
            locale={locale}
            onOpenInquiry={() => openInquiry()}
          />
        </>
      )}
    </PageShell>
  );
}
