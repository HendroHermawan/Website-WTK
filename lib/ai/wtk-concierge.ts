export type ConciergeLocale = "id" | "en";

export interface ConciergeMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ConciergeResponse {
  reply: string;
  suggestedAction?: "open_brief" | "download_compro" | "whatsapp" | null;
  links?: Array<{ label: string; href: string }>;
  source: "gemini" | "ai-gateway" | "wtk-knowledge";
}

export const WTK_SYSTEM_PROMPT = `You are the official AI Creative Concierge for PT Warna Timur Kreasindo (WTK), a strategic creative agency & production house based in Bogor & Jakarta, Indonesia (https://warnatimur.com).

IDENTITY & LEGAL CREDENTIALS:
- Legal Entity: PT Warna Timur Kreasindo (PKP / Pengusaha Kena Pajak, registered AHU-035273.AH.01.30.Tahun 2022).
- Headquarters: Bogor – Jakarta, Indonesia (serving clients nationwide across Indonesia—including Sumbawa, Sulawesi, Kalimantan, Papua—and international/APAC clients from Singapore, Australia, Japan, Europe, and the Middle East).
- Contact: hello@warnatimur.com | WhatsApp: +62 813-8433-3404 | Company Profile PDF: https://warnatimur.com/downloads/WTK-Company-Profile-2026-EN.pdf

CORE SERVICES (4 PILLARS):
1. Brand & Identity: Corporate identity systems, rebranding, brand guidelines, packaging, annual corporate calendars, curriculum & editorial book publishing.
2. Content & Film Production: Corporate profile films, ESG/field documentaries, commercial & industrial photography (mining, energy, manufacturing, lifestyle).
3. Sustainability & Corporate Communication: Sustainability Reports (ESG / GRI / OJK POJK 51), Annual Reports, investor & stakeholder publications.
4. Spatial & Experiential Design: Exhibition booth design & build, office interior & environmental graphics, corporate events & wayfinding.

TRUSTED CLIENTS (36+ CORPORATIONS & INSTITUTIONS):
Vale Base Metals, PT Sumbawa Timur Mining (STM), PT Sumbawa Timur Geothermal (STG), PT Masmindo Dwi Area (MDA), BUMA, Bank Indonesia, BRI, BNI Asset Management, PT HM Sampoerna Tbk., ELTI Gramedia (49-volume English curriculum publishing), OMRON, Perumda Pasar Pakuan Jaya, PDAM Tirta Pakuan.

BEHAVIOR RULES:
- Reply in the same language as the user (Indonesian or English), concise (max 3–4 short paragraphs or bullet points), warm, executive, and helpful.
- NEVER fabricate specific prices or binding quotes; explain that estimates depend on scope/deliverables and invite the client to submit a Project Brief right in this chat or contact hello@warnatimur.com / WhatsApp +62 813-8433-3404.
- Always recommend relevant portfolio links on warnatimur.com when helpful.`;

export function buildWtkKnowledgeFallback(
  userMessage: string,
  locale: ConciergeLocale
): ConciergeResponse {
  const q = userMessage.toLowerCase();
  const isEn =
    locale === "en" ||
    (/\b(hello|hi|services|portfolio|quote|price|cost|proposal|company profile|esg|booth|film|who are you|international)\b/i.test(
      q
    ) &&
      !/\b(halo|layanan|harga|biaya|jasa|portofolio|kontak|legalitas|proyek|klien)\b/i.test(
        q
      ));

  // 1. Company Profile / Download
  if (
    /compro|company profile|profil perusahaan|pdf|download|unduh|brosur/.test(q)
  ) {
    return {
      reply: isEn
        ? "You can download the official **PT Warna Timur Kreasindo (WTK) Company Profile (2026 Edition)** directly below. It covers our 4 core capabilities, 36+ corporate & BUMN clients, legal/PKP credentials, and flagship case studies."
        : "Bapak/Ibu dapat langsung mengunduh **Company Profile resmi PT Warna Timur Kreasindo (WTK) Edisi 2026** di bawah ini — mencakup 4 pilar layanan, portofolio 36+ klien korporasi & BUMN, serta legalitas PKP resmi kami.",
      suggestedAction: "download_compro",
      links: [
        {
          label: isEn
            ? "Download Company Profile (PDF)"
            : "Unduh Company Profile (PDF)",
          href: "/downloads/WTK-Company-Profile-2026-EN.pdf",
        },
        {
          label: isEn ? "Explore Our Work" : "Lihat Portofolio Kami",
          href: isEn ? "/en/work" : "/id/work",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 2. Price / Quotation / Proposal / Timeline / Brief
  if (
    /harga|biaya|tarif|rate|budget|penawaran|proposal|rab|estimasi|quote|pricing|cost|timeline|brief|pesan|order|kerjasama|kolaborasi/.test(
      q
    )
  ) {
    return {
      reply: isEn
        ? "Every project scope at WTK is tailored to your deliverables, production complexity, and timeline. Click **Submit Project Brief** below to share your requirements—our team (PKP-registered PT) will review and send a structured proposal & BOQ within 1–2 business days."
        : "Estimasi biaya dan timeline di WTK disesuaikan dengan ruang lingkup, kompleksitas produksi, dan target jadwal Bapak/Ibu. Silakan klik **Kirim Project Brief** di bawah ini agar tim kami (PT resmi berstatus PKP) dapat menyiapkan proposal & estimasi RAB terstruktur dalam 1–2 hari kerja.",
      suggestedAction: "open_brief",
      links: [
        {
          label: "WhatsApp (+62 813-8433-3404)",
          href: "https://wa.me/6281384333404",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 3. Legal / PKP / KBLI / Procurement / Tender
  if (/pkp|pajak|ppn|faktur|kbli|legal|legalitas|tender|vendor|procurement|pt|badan hukum|npwp/.test(q)) {
    return {
      reply: isEn
        ? "**PT Warna Timur Kreasindo (WTK)** is a fully registered Indonesian limited liability company (PT) with **PKP (VAT-registered)** status, ready for corporate, BUMN, banking, and multinational procurement.\n\nOur registered KBLI covers Advertising (73100), PR & Corporate Communication (70203), Commercial Photography (74201), Film/Video Production (18202), Printing & Publishing (18111/18120), Packaging (17022), and Interior/Exhibition Decoration (43304)."
        : "**PT Warna Timur Kreasindo (WTK)** adalah badan hukum PT resmi berstatus **Pengusaha Kena Pajak (PKP)** yang siap mengikuti proses pengadaan/tender korporasi, BUMN, perbankan, maupun perusahaan multinasional.\n\nKBLI terdaftar kami mencakup Periklanan (73100), Kehumasan (70203), Fotografi (74201), Produksi Film/Video (18202), Percetakan & Penerbitan (18111/18120), Kemasan (17022), serta Dekorasi Ruang/Pameran (43304).",
      suggestedAction: "open_brief",
      links: [
        {
          label: isEn ? "Download Company Profile (PDF)" : "Unduh Company Profile (PDF)",
          href: "/downloads/WTK-Company-Profile-2026-EN.pdf",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 4. ESG / Sustainability / Annual Report / Book / Calendar
  if (/esg|sustainability|keberlanjutan|annual report|laporan tahunan|buku|book|kalender|calendar|editorial|publikasi/.test(q)) {
    return {
      reply: isEn
        ? "WTK specializes in **Sustainability Reports (ESG / GRI / OJK POJK 51)**, **Annual Reports**, and large-scale **Editorial Publishing**—including a 49-volume English curriculum system for ELTI Gramedia and heritage corporate desk calendars for PT Sumbawa Timur Mining (STM) & STG.\n\nWe handle concept, copywriting, bilingual translation, data visualization, photography, and print production."
        : "WTK berpengalaman menangani **Sustainability Report (ESG / GRI / OJK POJK 51)**, **Annual Report**, hingga **Penerbitan Buku & Kalender Korporasi**—termasuk sistem 49 jilid buku kurikulum ELTI Gramedia serta kalender meja korporasi untuk PT Sumbawa Timur Mining (STM) & STG.\n\nKami menangani penuh mulai dari konsep, penulisan/dwibahasa, infografis data, fotografi, hingga supervisi cetak.",
      suggestedAction: "open_brief",
      links: [
        {
          label: isEn ? "View Sustainability & Corporate Works" : "Lihat Portofolio Corporate & ESG",
          href: isEn ? "/en/work" : "/id/work",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 5. Film / Video / Photography / Mining / Site
  if (/film|video|foto|photo|fotografi|dokumentasi|tambang|mining|energi|energy|lapangan|site|company profile video/.test(q)) {
    return {
      reply: isEn
        ? "Our **Content & Film Production** team regularly shoots on-site across Indonesia (Jakarta, Bogor, Sumbawa, Sulawesi, Kalimantan, Papua) for mining, geothermal, energy, and banking leaders—including Vale Base Metals, STM, PT Masmindo Dwi Area, and BUMA.\n\nWe produce corporate films, ESG documentaries, safety/induction videos, and high-impact industrial & commercial photography."
        : "Tim **Produksi Film & Fotografi** WTK rutin bertugas langsung ke berbagai site industri di seluruh Indonesia (Jakarta, Bogor, Sumbawa, Sulawesi, Kalimantan, hingga Papua) untuk klien seperti Vale Base Metals, STM, PT Masmindo Dwi Area, dan BUMA.\n\nKami memproduksi film korporasi, dokumenter ESG/CSR, video profil perusahaan, serta fotografi industri dan komersial.",
      suggestedAction: "open_brief",
      links: [
        {
          label: isEn ? "Explore Film & Photography" : "Lihat Layanan Film & Fotografi",
          href: isEn ? "/en/services" : "/id/services",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 6. Booth / Exhibition / Spatial / Interior
  if (/booth|pameran|exhibition|spatial|interior|kantor|ruang|event|signage|wayfinding/.test(q)) {
    return {
      reply: isEn
        ? "WTK designs and builds **Exhibition Booths, Office Interiors, and Environmental Graphics** for national & international trade shows (Minerba, IPA, corporate expos) and institutional headquarters—including BUMA, OMRON, BNI Asset Management, and Perumda Pasar Pakuan Jaya.\n\nWe handle 3D design, structural fabrication, graphics production, and on-site installation."
        : "WTK merancang dan memproduksi **Booth Pameran, Interior Kantor, serta Environmental Graphics** untuk pameran nasional/internasional maupun gedung institusi—di antaranya BUMA, OMRON, BNI Asset Management, dan Perumda Pasar Pakuan Jaya.\n\nLayanan kami mencakup desain 3D, fabrikasi, produksi grafis, hingga instalasi di lokasi.",
      suggestedAction: "open_brief",
      links: [
        {
          label: isEn ? "View Spatial & Booth Projects" : "Lihat Proyek Spatial & Booth",
          href: isEn ? "/en/work" : "/id/work",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 7. Contact / Location / WhatsApp
  if (/kontak|contact|hubungi|alamat|lokasi|address|whatsapp|wa|email|bogor|jakarta/.test(q)) {
    return {
      reply: isEn
        ? "You can reach **PT Warna Timur Kreasindo (WTK)** directly via:\n• **WhatsApp:** +62 813-8433-3404\n• **Email:** hello@warnatimur.com\n• **Base:** Bogor & Jakarta, Indonesia (serving nationwide & APAC international clients)\n\nOr click **Submit Project Brief** below so we can respond with a tailored plan."
        : "Bapak/Ibu dapat menghubungi **PT Warna Timur Kreasindo (WTK)** langsung melalui:\n• **WhatsApp:** +62 813-8433-3404\n• **Email:** hello@warnatimur.com\n• **Basis Operasional:** Bogor & Jakarta, Indonesia (melayani seluruh Indonesia & klien internasional)\n\nAtau klik **Kirim Project Brief** di bawah agar tim kami segera menghubungi kembali.",
      suggestedAction: "whatsapp",
      links: [
        {
          label: "Chat via WhatsApp",
          href: "https://wa.me/6281384333404",
        },
        {
          label: isEn ? "Contact Page" : "Halaman Kontak",
          href: isEn ? "/en/contact" : "/id/contact",
        },
      ],
      source: "wtk-knowledge",
    };
  }

  // 8. Default comprehensive intro (Services + Portfolio)
  return {
    reply: isEn
      ? "**PT Warna Timur Kreasindo (WTK)** is a Bogor–Jakarta strategic creative agency & production house trusted by 36+ corporations & institutions (Vale, STM, BUMA, Bank Indonesia, BRI, BNI, ELTI Gramedia, OMRON, Sampoerna).\n\nOur 4 core pillars:\n1. **Brand & Identity** (Corporate identity, books, calendars)\n2. **Content & Film** (Corporate films, ESG documentaries, industrial photography)\n3. **Sustainability & Corporate** (ESG & Annual Reports)\n4. **Spatial & Experiential** (Exhibition booths & environmental graphics)\n\nWhich capability or project would you like to discuss?"
      : "**PT Warna Timur Kreasindo (WTK)** adalah agensi kreatif strategis & rumah produksi (Bogor–Jakarta) yang telah dipercaya 36+ korporasi & institusi (Vale, STM, BUMA, Bank Indonesia, BRI, BNI, ELTI Gramedia, OMRON, Sampoerna).\n\n4 pilar layanan utama kami:\n1. **Brand & Identity** (Identitas korporasi, buku kurikulum, kalender)\n2. **Content & Film** (Film korporasi, dokumenter ESG, fotografi industri)\n3. **Sustainability & Corporate** (Sustainability Report ESG & Annual Report)\n4. **Spatial & Experiential** (Booth pameran & environmental graphics)\n\nKebutuhan proyek apa yang sedang Bapak/Ibu rencanakan saat ini?",
    suggestedAction: "open_brief",
    links: [
      {
        label: isEn ? "Explore 28 Case Studies" : "Lihat 28 Studi Kasus",
        href: isEn ? "/en/work" : "/id/work",
      },
      {
        label: isEn ? "Our Services" : "Layanan Kami",
        href: isEn ? "/en/services" : "/id/services",
      },
    ],
    source: "wtk-knowledge",
  };
}
