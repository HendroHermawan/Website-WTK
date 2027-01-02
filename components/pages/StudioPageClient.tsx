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

  const isId = locale === "id";
  const studioTitle = isId
    ? dict.studioIntro.headlineLines.join(" ")
    : [hp.studioHeadlineLine1, hp.studioHeadlineLine2]
        .filter(Boolean)
        .join(" ");
  const studioLeadText = isId
    ? dict.studioIntro.lead
    : hp.studioLead || dict.studioIntro.lead;
  const studioPhilosophyText = isId
    ? "Ketika kejelasan strategis bertemu arahan artistik yang ekspresif."
    : hp.studioPhilosophyHeading ||
      "Where strategic clarity meets expressive art direction.";
  const studioBodyText = isId
    ? dict.studioIntro.body
    : hp.studioBody || dict.studioIntro.body;
  const studioPrinciplesList = isId
    ? dict.studioIntro.principles
    : hp.studioPrinciples && hp.studioPrinciples.length > 0
      ? hp.studioPrinciples
      : dict.studioIntro.principles;
  const studioBannerImg =
    hp.studioPageImageUrl || hp.studioImageUrl || "/images/studio-about.jpg";
  const clients =
    hp.clients && hp.clients.length > 0 ? hp.clients : VERIFIED_CLIENTS;

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          {/* 00 — DARK OBSIDIAN HERO BAND (MATCHES HOMEPAGE) */}
          <section className="bg-[#0A0A09] pt-[118px] pb-16 md:pt-[142px] md:pb-24">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="text-meta text-white/80">
                    {locale === "id"
                      ? "TENTANG KAMI — PT WARNA TIMUR KREASINDO"
                      : "ABOUT US — PT WARNA TIMUR KREASINDO"}
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 max-w-[14ch] text-white">
                  {studioTitle || "A CREATIVE SPACE FOR BOLD IDEAS."}
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[54ch] text-white/75">
                  {studioLeadText}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <SubtleParallax
                  offset={18}
                  className="aspect-[16/9] w-full rounded-[32px] border border-white/10 bg-[#141413] lg:aspect-[21/9]"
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
            </Container>
          </section>

          {/* 01 — PHILOSOPHY & PRINCIPLES (WARM STONE BAND) */}
          <section className="theme-stone bg-bg py-20 text-ink md:py-28">
            <Container>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-meta text-ink-muted">
                    {locale === "id" ? "01 / FILOSOFI" : "01 / PHILOSOPHY"}
                  </p>
                  <h2 className="text-editorial-h2 mt-3 text-ink">
                    {studioPhilosophyText}
                  </h2>
                </div>
                <div className="space-y-5 lg:col-span-7">
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {studioBodyText}
                  </p>
                  <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                    {studioPrinciplesList.map((p, idx) => (
                      <div
                        key={`${p.label}-${idx}`}
                        className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs"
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
            </Container>
          </section>

          {/* 02 — FOUNDER & CORE LEADERSHIP TEAM (DARK OBSIDIAN BAND) */}
          <section className="border-t border-white/10 bg-[#0A0A09] py-20 text-white md:py-24">
            <Container>
              <div className="mb-10 border-b border-white/10 pb-6 sm:mb-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {locale === "id"
                    ? "02 / KEPEMIMPINAN & TIM INTI"
                    : "02 / LEADERSHIP & CORE TEAM"}
                </p>
                <h2 className="text-editorial-h2 mt-2 text-white">
                  {locale === "id"
                    ? "Para kreator di balik setiap karya."
                    : "The minds behind the craft."}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
                {[
                  {
                    name: hp.founderName || "Hendro Hermawan",
                    role: hp.founderRole || "Founder & Creative Director",
                    imageUrl:
                      hp.founderImageUrl ||
                      "/images/wtk/founder-hendro-hermawan.jpg",
                    bio1:
                      locale === "id"
                        ? hp.founderBio1Id ||
                          "Nama saya Hendro Hermawan, Founder & Creative Director dengan pengalaman lebih dari dua dekade dalam mengubah ide menjadi cerita visual yang memikat. Saya unggul dalam identitas merek, fotografi, serta media cetak dan digital, dengan pendekatan yang terukur sekaligus mendorong batas-batas kreativitas."
                        : hp.founderBio1En ||
                          "I’m Hendro Hermawan, a Founder & Creative Director with over two decades of experience transforming ideas into compelling visual stories. I specialize in brand identity, photography, and print and digital media, consistently pushing creative boundaries with strategic clarity.",
                    bio2:
                      locale === "id"
                        ? hp.founderBio2Id ||
                          "Dengan latar belakang keahlian di bidang arsitektur dan fotografi, saya memadukan kepekaan artistik, keahlian teknis, dan konteks desain kontemporer untuk menghadirkan solusi visual yang berdampak tinggi, relevan, dan meninggalkan kesan yang kuat."
                        : hp.founderBio2En ||
                          "With a background in architecture and photography, I blend artistic sensibility, technical expertise, and contemporary design to deliver high-impact visual solutions that resonate and endure.",
                  },
                  {
                    name: "Arif Wicaksono",
                    role: "Creative Technologist & Audio-Visual Artist",
                    imageUrl: "/images/wtk/team-arif-wicaksono.jpg",
                    bio1:
                      locale === "id"
                        ? "Nama saya Arif Wicaksono, Creative Technologist & Audio-Visual Artist dengan pengalaman lebih dari dua dekade di industri kreatif. Saya merangkai ilustrasi, musik, motion graphic, dan Augmented Reality menjadi pengalaman yang mengajak audiens melihat, mendengar, dan menjelajah, dengan rekam jejak pameran di tingkat nasional maupun internasional."
                        : "I’m Arif Wicaksono, a Creative Technologist & Audio-Visual Artist with over two decades of experience in the creative industry. I weave illustration, music, motion graphics, and Augmented Reality into immersive experiences that invite audiences to see, listen, and explore, with works exhibited nationally and internationally.",
                    bio2:
                      locale === "id"
                        ? "Berbekal pendidikan Desain Komunikasi Visual di Institut Seni Indonesia Yogyakarta, saya memadukan kepekaan artistik dengan teknologi. Perjalanan saya mencakup motion graphic untuk opera musikal Garin Nugroho serta aset visual untuk siaran nasional Hari Kemerdekaan 2021. Bagi saya, teknologi adalah cara baru untuk menghidupkan cerita."
                        : "With a background in Visual Communication Design from the Indonesian Institute of the Arts, Yogyakarta, I bring artistic sensibility and technology together. My journey includes motion graphics for a Garin Nugroho musical opera and visual assets for the 2021 Independence Day national broadcast. To me, technology is a new way to bring stories to life.",
                  },
                  {
                    name: "Ry. Maulana",
                    role: "Director & Narrative Strategist",
                    imageUrl: "/images/wtk/team-ry-maulana.jpg",
                    bio1:
                      locale === "id"
                        ? "Nama saya Ry. Maulana, Director & Narrative Strategist yang berkarya lintas disiplin antara seni pertunjukan dan sinema. Saya merangkai gagasan menjadi strategi narasi, naskah, dan penyutradaraan yang tidak hanya kuat secara visual, tetapi juga mampu menghidupkan emosi serta membangun kedalaman cerita di setiap karya."
                        : "I’m Ry. Maulana, a Director & Narrative Strategist working across disciplines, bridging performing arts and cinema. I translate ideas into narrative strategies, scripts, and direction that are not only visually compelling, but also emotionally resonant and rich in depth.",
                    bio2:
                      locale === "id"
                        ? "Di luar produksi komersial dan sinema, saya aktif menggeluti jurnal seni tradisi sebagai dokumentaris. Perpaduan kepekaan panggung, disiplin sinematik, dan pendekatan dokumenter ini menjadi fondasi saya dalam menangkap realitas serta merawat cerita-cerita budaya agar tetap relevan, jujur, dan membekas bagi audiens masa kini."
                        : "Beyond commercial production and cinema, I actively engage with traditional arts journals as a documentarian. This blend of stage sensibility, cinematic discipline, and documentary rigor shapes how I capture reality and preserve cultural stories—keeping them honest, relevant, and lasting for contemporary audiences.",
                  },
                ].map((member, idx) => (
                  <Reveal key={member.name} delay={idx * 0.08}>
                    <article className="flex h-full flex-col rounded-[22px] border border-white/10 bg-[#121211] p-5 sm:p-6 xl:p-7">
                      <div className="flex items-center gap-4">
                        <div className="relative aspect-[4/5] w-[84px] shrink-0 overflow-hidden rounded-[14px] border border-white/12 bg-[#161616] sm:w-[96px] lg:w-[88px] xl:w-[100px]">
                          <EditorialImage
                            src={member.imageUrl}
                            alt={`${member.name} — ${member.role}`}
                            fill
                            sizes="(max-width: 640px) 84px, 100px"
                            containerClassName="h-full w-full"
                            imageClassName="object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug tracking-[-0.02em] text-white xl:text-[22px]">
                            {member.name}
                          </h3>
                          <p className="mt-1 font-mono text-[10px] font-semibold uppercase leading-relaxed tracking-[0.09em] text-accent">
                            {member.role}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 space-y-3.5 border-t border-white/10 pt-5 text-[14px] leading-[1.72] text-white/85">
                        <p>{member.bio1}</p>
                        <p>{member.bio2}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>

          {/* 03 — VERIFIED CLIENTS & INSTITUTIONAL PARTNERS (WARM STONE BAND) */}
          <section className="theme-stone bg-[#ECEAE4] py-20 text-ink md:py-24">
            <Container>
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
