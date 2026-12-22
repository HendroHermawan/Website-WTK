import type { Locale } from "./config";
import type { ApproachStep, JournalArticle } from "@/data/homepage";
import type { CaseStudyProject, ProjectCategory } from "@/data/projects";
import { PROJECTS } from "@/data/projects";

export interface DisciplineItem {
  index: string;
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  thumbnail: string;
  thumbnailAlt: string;
}

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  brandTagline: string;
  nav: {
    home: string;
    studio: string;
    services: string;
    works: string;
    journal: string;
    contact: string;
    menu: string;
    close: string;
    startProject: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: [string, string];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    badgeTitle: string;
    badgeSubtitle: string;
    caption: string;
  };
  studioIntro: {
    eyebrow: string;
    headlineLines: [string, string];
    lead: string;
    body: string;
    principles: { label: string; value: string }[];
    ctaLabel: string;
    credentialsBtn: string;
  };
  disciplines: {
    eyebrow: string;
    headline: string;
    description: string;
    exploreLabel: string;
    allServicesLabel: string;
    items: DisciplineItem[];
  };
  selectedWorks: {
    eyebrow: string;
    headline: string;
    description: string;
    viewAll: string;
  };
  process: {
    eyebrow: string;
    headlineLines: [string, string];
    description: string;
    steps: ApproachStep[];
  };
  journal: {
    eyebrow: string;
    headlineLines: [string, string];
    description: string;
    viewAll: string;
    readLabel: string;
    modalNote: string;
    articles: JournalArticle[];
  };
  contactCta: {
    eyebrow: string;
    headlineTop: string;
    headlineHighlight: string;
    subcopy: string;
    buttonLabel: string;
  };
  footer: {
    description: string;
    navHeading: string;
    contactHeading: string;
    socialHeading: string;
    backToTop: string;
    rights: string;
  };
  workPage: {
    eyebrow: string;
    demoBadge: string;
    title: string;
    lead: string;
    demoNote: string;
    allLabel: string;
    showingPrefix: string;
    ofLabel: string;
    viewCaseStudy: string;
    categoryLabels: Record<ProjectCategory, string>;
  };
  caseStudy: {
    backToWorks: string;
    caseStudyLabel: string;
    demoDataBadge: string;
    clientLabel: string;
    categoryLabel: string;
    sectorLabel: string;
    yearLabel: string;
    bgIndex: string;
    bgHeading: string;
    strategyIndex: string;
    explorationIndex: string;
    explorationHeading: string;
    outcomeIndex: string;
    outcomeHeading: string;
    deliverablesLabel: string;
    galleryIndex: string;
    galleryHeading: string;
    platesLabel: string;
    interestedEyebrow: string;
    interestedCopyPrefix: string;
    similarProjectBtn: string;
    nextLabel: string;
    exploreNext: string;
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    workTitle: string;
    workDescription: string;
  };
}

const EN_DICTIONARY: SiteDictionary = {
  locale: "en",
  htmlLang: "en",
  brandTagline: "Creative Innovation Space",
  nav: {
    home: "Home",
    studio: "Studio",
    services: "Services",
    works: "Works",
    journal: "Journal",
    contact: "Start a Project",
    menu: "Menu",
    close: "Close",
    startProject: "Start a Project",
  },
  hero: {
    eyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
    headlineLines: ["CREATIVE IDEAS.", "MEANINGFUL IMPACT."],
    subheadline:
      "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
    primaryCta: "Explore Our Work",
    secondaryCta: "Start a Project",
    badgeTitle: "Multidisciplinary Studio",
    badgeSubtitle: "Strategy · Design · Film · Innovation",
    caption: "00 / ART DIRECTION — WTK EDITORIAL STUDY",
  },
  studioIntro: {
    eyebrow: "01 / STUDIO INTRODUCTION",
    headlineLines: ["A CREATIVE SPACE", "FOR BOLD IDEAS."],
    lead: "PT Warna Timur Kreasindo (WTK) is a multidisciplinary creative innovation space uniting strategic rigor with contemporary visual storytelling.",
    body: "As an integrated creative and production partner, we unite strategic thinking, visual craft, audiovisual production, and spatial execution under one roof—helping corporations, institutions, and ambitious brands communicate with clarity and lasting impact.",
    principles: [
      { label: "Perspective", value: "Strategy before aesthetics" },
      { label: "Craft", value: "Editorial precision in every detail" },
      { label: "Partnership", value: "Long-term brand equity & impact" },
    ],
    ctaLabel: "About the Studio",
    credentialsBtn: "Request Credentials",
  },
  disciplines: {
    eyebrow: "02 / CREATIVE DISCIPLINES",
    headline: "WHAT WE CREATE.",
    description:
      "Four integrated core capabilities operating under one cohesive art direction—from brand identity and film production to corporate communication and spatial experiences.",
    exploreLabel: "Explore",
    allServicesLabel: "All Services",
    items: [
      {
        index: "01",
        slug: "brand-identity",
        title: "Brand Identity",
        summary:
          "Distinctive identity systems, brand architecture, and visual guidelines built for lasting institutional clarity.",
        deliverables: [
          "Brand Strategy & Positioning",
          "Logo & Visual Systems",
          "Typography & Color Architecture",
          "Comprehensive Brand Guidelines",
        ],
        thumbnail: "/images/wtk/portfolio/bni-backdrop.jpg",
        thumbnailAlt: "BNI Asset Management Loyalty Program & Golf Tournament branding by WTK",
      },
      {
        index: "02",
        slug: "graphic-design",
        title: "Graphic Design",
        summary:
          "Editorial publications, corporate reports, packaging, and graphic systems shaped with contemporary minimalism.",
        deliverables: [
          "Annual Reports & Monographs",
          "Packaging & Print Collateral",
          "Corporate Presentation Decks",
          "Exhibition & Spatial Graphics",
        ],
        thumbnail: "/images/wtk/portfolio/graphic-corp-id.jpg",
        thumbnailAlt: "Corporate identity and editorial print collateral by WTK",
      },
      {
        index: "03",
        slug: "photography",
        title: "Photography",
        summary:
          "Art-directed commercial, still-life, architectural, and editorial photography tailored to your brand world.",
        deliverables: [
          "Campaign & Editorial Shoots",
          "Product & Still-Life Direction",
          "Corporate & Architectural Shoots",
          "Retouching & Color Grading",
        ],
        thumbnail: "/images/wtk/portfolio/industrial-1.jpg",
        thumbnailAlt: "Industrial engineering and fabrication commercial photography by WTK",
      },
      {
        index: "04",
        slug: "videography",
        title: "Videography",
        summary:
          "Cinema-grade brand films, corporate profiles, and visual narratives directed from concept through final grade.",
        deliverables: [
          "Brand & Campaign Films",
          "Corporate Profile Videos",
          "Motion Direction & Editing",
          "Multi-Channel Cutdowns",
        ],
        thumbnail: "/images/wtk/portfolio/event-01.jpg",
        thumbnailAlt: "Corporate film, brand activation, and event production by WTK",
      },
      {
        index: "05",
        slug: "illustration",
        title: "Illustration",
        summary:
          "Bespoke editorial illustration systems and tactile visual artwork that give brands an unmistakable voice.",
        deliverables: [
          "Custom Brand Illustration Systems",
          "Editorial & Campaign Artwork",
          "Iconography & Visual Metaphors",
          "Print & Packaging Art",
        ],
        thumbnail: "/images/wtk/portfolio/buma-booth-1.jpg",
        thumbnailAlt: "BUMA corporate branding, fleet, and exhibition booth design by WTK",
      },
      {
        index: "06",
        slug: "digital-marketing",
        title: "Digital Marketing",
        summary:
          "Integrated creative campaigns and digital communication systems designed for meaningful audience connection.",
        deliverables: [
          "Creative Campaign Direction",
          "Social Media Visual Systems",
          "Digital Launch Collateral",
          "Content Strategy & Assets",
        ],
        thumbnail: "/images/wtk/portfolio/event-melodi-1.jpg",
        thumbnailAlt: "Melodi untuk Bumi digital event campaign artwork by WTK",
      },
    ],
  },
  selectedWorks: {
    eyebrow: "03 / PORTFOLIO SHOWCASE",
    headline: "SELECTED WORKS.",
    description:
      "Selected commissions by PT Warna Timur Kreasindo across branding, corporate communication, industrial photography, videography, editorial print, and digital campaigns.",
    viewAll: "Explore All Works",
  },
  process: {
    eyebrow: "04 / CREATIVE PROCESS",
    headlineLines: ["FROM IDEAS", "TO IMPACT."],
    description:
      "A clear four-stage methodology aligning strategic discovery with expressive visual execution.",
    steps: [
      {
        index: "01",
        phase: "DISCOVER",
        title: "Understanding the challenge.",
        description:
          "We immerse ourselves in your brand context, audience insights, competitive landscape, and business objectives before sketching a single line.",
      },
      {
        index: "02",
        phase: "STRATEGIZE",
        title: "Developing creative direction.",
        description:
          "Research is distilled into a clear positioning framework, narrative angle, and visual art direction that anchors every creative decision.",
      },
      {
        index: "03",
        phase: "CREATE",
        title: "Turning ideas into visual experiences.",
        description:
          "Our multidisciplinary team crafts cohesive identity systems, photography, film, illustration, and editorial assets with obsessive attention to detail.",
      },
      {
        index: "04",
        phase: "DELIVER",
        title: "Producing meaningful results.",
        description:
          "We hand over production-ready files, comprehensive guidelines, and campaign toolkits built to scale consistently across every channel.",
      },
    ],
  },
  journal: {
    eyebrow: "05 / FEATURED JOURNAL",
    headlineLines: ["THOUGHTS,", "IDEAS & INSPIRATION."],
    description:
      "Editorial essays, studio perspectives, and visual culture notes from PT Warna Timur Kreasindo.",
    viewAll: "All Journal Articles",
    readLabel: "Read Article",
    modalNote:
      "DEMO editorial preview — fully manageable through the WTK Admin CMS (/admin).",
    articles: [
      {
        id: "journal-01",
        index: "01",
        category: "Brand Systems",
        date: "2026",
        readTime: "4 min read",
        title: "Why Restraint Remains the Strongest Signal in Corporate Branding",
        excerpt:
          "[DEMO: An editorial reflection on how disciplined typography, whitespace, and clear visual hierarchy build institutional trust.]",
        body: [
          "[DEMO: Opening paragraph exploring why loud visual trends fade quickly while structured, editorial brand systems retain authority over decades.]",
          "[DEMO: Second paragraph discussing practical applications of editorial minimalism—modular grids, deliberate contrast, and tactile material choices—in modern corporate communication.]",
        ],
        image: "/images/journal-01.jpg",
        imageAlt:
          "Minimalist paper swatches, color cards, and matte black ruler on pale stone desk",
      },
      {
        id: "journal-02",
        index: "02",
        category: "Art Direction",
        date: "2026",
        readTime: "5 min read",
        title: "Light, Materiality, and Pacing in Modern Commercial Photography",
        excerpt:
          "[DEMO: Notes from the studio on crafting cohesive photographic narratives that align seamlessly with brand identity.]",
        body: [
          "[DEMO: Opening paragraph on treating commercial photography as an integral part of the brand system rather than an afterthought.]",
          "[DEMO: Second paragraph covering pre-production art direction, lighting consistency, and tonal discipline across digital and print formats.]",
        ],
        image: "/images/journal-02.jpg",
        imageAlt:
          "Matte black medium-format camera resting on warm travertine block with architectural shadows",
      },
      {
        id: "journal-03",
        index: "03",
        category: "Visual Strategy",
        date: "2026",
        readTime: "3 min read",
        title: "Bridging Physical Print Craft and Digital Brand Communication",
        excerpt:
          "[DEMO: How tactile design sensibilities inform clearer, calmer, and more memorable digital experiences.]",
        body: [
          "[DEMO: Opening paragraph examining how editorial print traditions—proportion, rhythm, and typographic clarity—translate directly into responsive digital interfaces.]",
          "[DEMO: Second paragraph on building unified creative assets that perform consistently from executive monographs to digital campaigns.]",
        ],
        image: "/images/journal-03.jpg",
        imageAlt:
          "Minimalist geometric paper cutouts casting architectural shadows on neutral surface",
      },
    ],
  },
  contactCta: {
    eyebrow: "06 / PROJECT INQUIRY",
    headlineTop: "HAVE A GOOD IDEA?",
    headlineHighlight: "LET'S MAKE IT HAPPEN.",
    subcopy:
      "Partner with WTK to shape your next brand identity, campaign, film, or visual communication initiative.",
    buttonLabel: "Start a Project",
  },
  footer: {
    description:
      "PT Warna Timur Kreasindo — Creative Innovation Space transforming ideas into meaningful visual experiences, brands, and communication.",
    navHeading: "Navigation",
    contactHeading: "Contact & Studio",
    socialHeading: "Social Channels",
    backToTop: "Back to top",
    rights: "All rights reserved.",
  },
  workPage: {
    eyebrow: "PORTFOLIO ARCHIVE — PT WARNA TIMUR KREASINDO",
    demoBadge: "SELECTED WTK ARCHIVE",
    title: "SELECTED WORKS.",
    lead: "Real commissions by PT Warna Timur Kreasindo across branding, corporate communication, photography, videography, editorial publications, and digital campaigns.",
    demoNote:
      "Curated from the official PT Warna Timur Kreasindo portfolio archive. Additional works can be managed anytime via /admin.",
    allLabel: "All",
    showingPrefix: "SHOWING",
    ofLabel: "OF",
    viewCaseStudy: "View Case Study",
    categoryLabels: {
      "Branding & Identity": "Branding & Identity",
      "Corporate Communication": "Corporate Communication",
      Photography: "Photography",
      Videography: "Videography",
      "Editorial & Publication": "Editorial & Publication",
      "Digital Campaign": "Digital Campaign",
    },
  },
  caseStudy: {
    backToWorks: "Back to All Works",
    caseStudyLabel: "CASE STUDY",
    demoDataBadge: "DEMO DATA",
    clientLabel: "Client",
    categoryLabel: "Category",
    sectorLabel: "Sector",
    yearLabel: "Year",
    bgIndex: "01 / BACKGROUND & CHALLENGE",
    bgHeading: "Understanding the context.",
    strategyIndex: "02 / CREATIVE STRATEGY",
    explorationIndex: "03 / VISUAL EXPLORATION",
    explorationHeading: "Materiality, grid, and visual craft.",
    outcomeIndex: "04 / FINAL OUTCOME",
    outcomeHeading: "Deliverables & lasting impact.",
    deliverablesLabel: "Scope & Deliverables",
    galleryIndex: "05 / GALLERY",
    galleryHeading: "Selected Frames",
    platesLabel: "PLATES",
    interestedEyebrow: "INTERESTED IN THIS DISCIPLINE?",
    interestedCopyPrefix:
      "Let's discuss how WTK can craft a tailored engagement in",
    similarProjectBtn: "Start a Similar Project",
    nextLabel: "NEXT CASE STUDY",
    exploreNext: "Explore Case Study",
  },
  seo: {
    homeTitle: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
    homeDescription:
      "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
    workTitle: "Works & Portfolio",
    workDescription:
      "Explore selected works and editorial case studies by PT Warna Timur Kreasindo (WTK).",
  },
};

const ID_DICTIONARY: SiteDictionary = {
  locale: "id",
  htmlLang: "id",
  brandTagline: "Creative Innovation Space",
  nav: {
    home: "Beranda",
    studio: "Studio",
    services: "Layanan",
    works: "Karya",
    journal: "Jurnal",
    contact: "Mulai Proyek",
    menu: "Menu",
    close: "Tutup",
    startProject: "Mulai Proyek",
  },
  hero: {
    eyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
    headlineLines: ["IDE KREATIF.", "DAMPAK BERMAKNA."],
    subheadline:
      "Kami mengubah gagasan menjadi pengalaman visual bermakna melalui strategi, desain, fotografi, film, dan inovasi kreatif.",
    primaryCta: "Jelajahi Karya Kami",
    secondaryCta: "Mulai Proyek",
    badgeTitle: "Studio Multidisiplin",
    badgeSubtitle: "Strategi · Desain · Film · Inovasi",
    caption: "00 / ART DIRECTION — STUDI EDITORIAL WTK",
  },
  studioIntro: {
    eyebrow: "01 / PERKENALAN STUDIO",
    headlineLines: ["RUANG KREATIF", "UNTUK GAGASAN BERANI."],
    lead: "PT Warna Timur Kreasindo (WTK) adalah Creative Innovation Space multidisiplin yang memadukan ketajaman strategi dengan penceritaan visual kontemporer.",
    body: "Sebagai mitra kreatif dan produksi terintegrasi, kami menyatukan ketajaman strategi, kualitas desain, produksi audiovisual, dan eksekusi ruang dalam satu atap—membantu perusahaan, institusi, dan merek berkomunikasi secara jelas dan berdampak jangka panjang.",
    principles: [
      { label: "Perspektif", value: "Strategi mendahului estetika" },
      { label: "Ketelitian", value: "Presisi editorial di setiap detail" },
      { label: "Kemitraan", value: "Ekuitas merek & dampak jangka panjang" },
    ],
    ctaLabel: "Tentang Studio",
    credentialsBtn: "Minta Profil Studio",
  },
  disciplines: {
    eyebrow: "02 / DISIPLIN KREATIF",
    headline: "APA YANG KAMI CIPTAKAN.",
    description:
      "Empat kapabilitas inti terpadu di bawah satu arahan artistik—dari identitas merek dan produksi film hingga komunikasi korporasi serta pengalaman ruang.",
    exploreLabel: "Jelajahi",
    allServicesLabel: "Semua Layanan",
    items: [
      {
        index: "01",
        slug: "brand-identity",
        title: "Brand Identity",
        summary:
          "Sistem identitas merek, arsitektur visual, dan panduan merek yang kuat untuk kejelasan institusional jangka panjang.",
        deliverables: [
          "Strategi & Positioning Merek",
          "Logo & Sistem Visual",
          "Arsitektur Tipografi & Warna",
          "Panduan Merek Lengkap",
        ],
        thumbnail: "/images/wtk/portfolio/bni-backdrop.jpg",
        thumbnailAlt: "Identitas merek BNI Asset Management Loyalty Program oleh WTK",
      },
      {
        index: "02",
        slug: "graphic-design",
        title: "Graphic Design",
        summary:
          "Publikasi editorial, laporan tahunan korporasi, kemasan, dan sistem grafis dengan pendekatan minimalis kontemporer.",
        deliverables: [
          "Laporan Tahunan & Monograf",
          "Kemasan & Materi Cetak",
          "Presentasi & Deck Korporasi",
          "Grafis Pameran & Ruang",
        ],
        thumbnail: "/images/wtk/portfolio/graphic-corp-id.jpg",
        thumbnailAlt: "Desain identitas korporasi dan publikasi cetak oleh WTK",
      },
      {
        index: "03",
        slug: "photography",
        title: "Photography",
        summary:
          "Fotografi komersial, still-life, arsitektur, dan editorial dengan pengarahan artistik sesuai dunia merek Anda.",
        deliverables: [
          "Pemotretan Kampanye & Editorial",
          "Fotografi Produk & Still-Life",
          "Dokumentasi Korporasi & Arsitektur",
          "Retouching & Color Grading",
        ],
        thumbnail: "/images/wtk/portfolio/industrial-1.jpg",
        thumbnailAlt: "Fotografi komersial industri dan fabrikasi oleh WTK",
      },
      {
        index: "04",
        slug: "videography",
        title: "Videography",
        summary:
          "Film merek berstandar sinema, video profil perusahaan, dan narasi visual dari konsep hingga penyuntingan akhir.",
        deliverables: [
          "Film Merek & Kampanye",
          "Video Profil Perusahaan",
          "Pengarahan Motion & Editing",
          "Adaptasi Multi-Kanal Digital",
        ],
        thumbnail: "/images/wtk/portfolio/event-01.jpg",
        thumbnailAlt: "Produksi film korporasi dan aktivasi event oleh WTK",
      },
      {
        index: "05",
        slug: "illustration",
        title: "Illustration",
        summary:
          "Sistem ilustrasi editorial khusus dan karya visual taktil yang memberi karakter tak tertukar pada cerita merek.",
        deliverables: [
          "Sistem Ilustrasi Merek Khusus",
          "Karya Editorial & Kampanye",
          "Ikonografi & Metafora Visual",
          "Ilustrasi Cetak & Kemasan",
        ],
        thumbnail: "/images/wtk/portfolio/buma-booth-1.jpg",
        thumbnailAlt: "Desain booth pameran dan komunikasi korporasi BUMA oleh WTK",
      },
      {
        index: "06",
        slug: "digital-marketing",
        title: "Digital Marketing",
        summary:
          "Kampanye kreatif terpadu dan sistem komunikasi digital untuk membangun koneksi bermakna dengan audiens.",
        deliverables: [
          "Arahan Kampanye Kreatif",
          "Sistem Visual Media Sosial",
          "Materi Peluncuran Digital",
          "Strategi Konten & Aset",
        ],
        thumbnail: "/images/wtk/portfolio/event-melodi-1.jpg",
        thumbnailAlt: "Kampanye digital Melodi untuk Bumi oleh WTK",
      },
    ],
  },
  selectedWorks: {
    eyebrow: "03 / PORTOFOLIO PILIHAN",
    headline: "KARYA TERPILIH.",
    description:
      "Kurasi karya nyata PT Warna Timur Kreasindo lintas disiplin mulai dari branding, komunikasi korporasi, fotografi industri, videografi, hingga kampanye digital.",
    viewAll: "Jelajahi Semua Karya",
  },
  process: {
    eyebrow: "04 / PROSES KREATIF",
    headlineLines: ["DARI GAGASAN", "MENUJU DAMPAK."],
    description:
      "Metodologi empat tahap yang menyelaraskan temuan strategis dengan eksekusi visual yang ekspresif.",
    steps: [
      {
        index: "01",
        phase: "DISCOVER",
        title: "Memahami tantangan.",
        description:
          "Kami mendalami konteks merek, wawasan audiens, lanskap industri, dan target bisnis Anda sebelum memulai perancangan.",
      },
      {
        index: "02",
        phase: "STRATEGIZE",
        title: "Merumuskan arahan kreatif.",
        description:
          "Riset diringkas menjadi kerangka positioning, sudut narasi, dan art direction yang menopang setiap keputusan desain.",
      },
      {
        index: "03",
        phase: "CREATE",
        title: "Mengubah ide menjadi pengalaman visual.",
        description:
          "Tim multidisiplin kami merancang sistem identitas, fotografi, film, ilustrasi, dan materi editorial dengan ketelitian tinggi.",
      },
      {
        index: "04",
        phase: "DELIVER",
        title: "Menghasilkan dampak nyata.",
        description:
          "Seluruh aset siap produksi, panduan merek lengkap, dan perangkat kampanye diserahkan agar konsisten di setiap kanal.",
      },
    ],
  },
  journal: {
    eyebrow: "05 / JURNAL PILIHAN",
    headlineLines: ["GAGASAN,", "IDE & INSPIRASI."],
    description:
      "Esai editorial, perspektif studio, dan catatan budaya visual dari PT Warna Timur Kreasindo.",
    viewAll: "Semua Artikel Jurnal",
    readLabel: "Baca Artikel",
    modalNote:
      "Pratinjau artikel DEMO — dapat dikelola langsung melalui WTK Admin CMS (/admin).",
    articles: [
      {
        id: "journal-01",
        index: "01",
        category: "Sistem Merek",
        date: "2026",
        readTime: "4 mnt baca",
        title:
          "Mengapa Kesederhanaan Tetap Menjadi Sinyal Terkuat dalam Branding Korporasi",
        excerpt:
          "[DEMO: Refleksi editorial mengenai bagaimana tipografi disiplin, ruang kosong, dan hierarki visual membangun kepercayaan institusional.]",
        body: [
          "[DEMO: Paragraf pembuka yang mengulas mengapa tren visual yang ramai cepat usang, sementara sistem merek editorial yang terstruktur tetap berwibawa dalam jangka panjang.]",
          "[DEMO: Paragraf kedua mengenai penerapan praktis prinsip minimalis editorial—grid modular, kontras terukur, dan pemilihan material cetak—dalam komunikasi korporasi modern.]",
        ],
        image: "/images/journal-01.jpg",
        imageAlt:
          "Contoh kertas warna netral dan penggaris logam hitam di atas meja batu",
      },
      {
        id: "journal-02",
        index: "02",
        category: "Art Direction",
        date: "2026",
        readTime: "5 mnt baca",
        title: "Cahaya, Materialitas, dan Ritme dalam Fotografi Komersial Modern",
        excerpt:
          "[DEMO: Catatan studio tentang merancang narasi fotografi yang menyatu utuh dengan karakter identitas merek.]",
        body: [
          "[DEMO: Paragraf pembuka tentang memperlakukan fotografi komersial sebagai bagian inti sistem merek, bukan sekadar pelengkap.]",
          "[DEMO: Paragraf kedua membahas pra-produksi art direction, konsistensi pencahayaan, dan kendali warna di media cetak maupun digital.]",
        ],
        image: "/images/journal-02.jpg",
        imageAlt:
          "Kamera medium-format hitam matte di atas balok batu travertine",
      },
      {
        id: "journal-03",
        index: "03",
        category: "Strategi Visual",
        date: "2026",
        readTime: "3 mnt baca",
        title: "Menjembatani Ketelitian Cetak Fisik dan Komunikasi Merek Digital",
        excerpt:
          "[DEMO: Bagaimana kepekaan desain editorial cetak melahirkan pengalaman digital yang lebih tenang, jelas, dan berkesan.]",
        body: [
          "[DEMO: Paragraf pembuka tentang bagaimana tradisi editorial cetak—proporsi, ritme, dan kejelasan tipografi—diterjemahkan langsung ke antarmuka digital responsif.]",
          "[DEMO: Paragraf kedua tentang membangun aset kreatif terpadu yang konsisten dari monograf eksekutif hingga kampanye digital.]",
        ],
        image: "/images/journal-03.jpg",
        imageAlt:
          "Komposisi potongan kertas geometris berlapis dengan bayangan arsitektural",
      },
    ],
  },
  contactCta: {
    eyebrow: "06 / MULAI PROYEK",
    headlineTop: "PUNYA GAGASAN MENARIK?",
    headlineHighlight: "MARI WUJUDKAN BERSAMA.",
    subcopy:
      "Bermitra bersama WTK untuk membentuk identitas merek, kampanye, film, atau komunikasi visual Anda berikutnya.",
    buttonLabel: "Mulai Proyek",
  },
  footer: {
    description:
      "PT Warna Timur Kreasindo — Creative Innovation Space yang mengubah gagasan menjadi pengalaman visual, merek, dan komunikasi yang bermakna.",
    navHeading: "Navigasi",
    contactHeading: "Kontak & Studio",
    socialHeading: "Media Sosial",
    backToTop: "Kembali ke atas",
    rights: "Hak cipta dilindungi.",
  },
  workPage: {
    eyebrow: "ARSIP PORTOFOLIO — PT WARNA TIMUR KREASINDO",
    demoBadge: "ARSIP KARYA WTK",
    title: "KARYA TERPILIH.",
    lead: "Kurasi karya nyata PT Warna Timur Kreasindo mencakup branding, komunikasi korporasi, fotografi, videografi, publikasi editorial, dan kampanye digital.",
    demoNote:
      "Dikurasi dari arsip resmi PT Warna Timur Kreasindo. Proyek tambahan dapat dikelola langsung melalui /admin.",
    allLabel: "Semua",
    showingPrefix: "MENAMPILKAN",
    ofLabel: "DARI",
    viewCaseStudy: "Lihat Studi Kasus",
    categoryLabels: {
      "Branding & Identity": "Branding & Identitas",
      "Corporate Communication": "Komunikasi Korporasi",
      Photography: "Fotografi",
      Videography: "Videografi",
      "Editorial & Publication": "Editorial & Publikasi",
      "Digital Campaign": "Kampanye Digital",
    },
  },
  caseStudy: {
    backToWorks: "Kembali ke Semua Karya",
    caseStudyLabel: "STUDI KASUS",
    demoDataBadge: "DATA DEMO",
    clientLabel: "Klien",
    categoryLabel: "Kategori",
    sectorLabel: "Sektor",
    yearLabel: "Tahun",
    bgIndex: "01 / LATAR BELAKANG & TANTANGAN",
    bgHeading: "Memahami konteks permasalahan.",
    strategyIndex: "02 / STRATEGI KREATIF",
    explorationIndex: "03 / EKSPLORASI VISUAL",
    explorationHeading: "Materialitas, grid, dan ketelitian visual.",
    outcomeIndex: "04 / HASIL AKHIR",
    outcomeHeading: "Deliverables & dampak jangka panjang.",
    deliverablesLabel: "Ruang Lingkup & Hasil Kerja",
    galleryIndex: "05 / GALERI",
    galleryHeading: "Pilihan Visual",
    platesLabel: "VISUAL",
    interestedEyebrow: "TERTARIK DENGAN DISIPLIN INI?",
    interestedCopyPrefix:
      "Mari diskusikan bagaimana WTK dapat membantu kebutuhan tim Anda di bidang",
    similarProjectBtn: "Diskusikan Proyek Serupa",
    nextLabel: "STUDI KASUS BERIKUTNYA",
    exploreNext: "Lihat Studi Kasus",
  },
  seo: {
    homeTitle: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
    homeDescription:
      "Kami mengubah gagasan menjadi pengalaman visual bermakna melalui strategi, desain, fotografi, film, dan inovasi kreatif.",
    workTitle: "Karya & Portofolio",
    workDescription:
      "Jelajahi karya pilihan dan studi kasus editorial PT Warna Timur Kreasindo (WTK).",
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === "id" ? ID_DICTIONARY : EN_DICTIONARY;
}

const ID_PROJECT_OVERRIDES: Record<
  string,
  Partial<Pick<CaseStudyProject, "title" | "summary" | "overview">>
> = {
  "bni-loyalty-golf-tournament": {
    title: "BNI Asset Management — Program Loyalti & Turnamen Golf",
    summary:
      "Identitas visual program loyalti, key visual turnamen, backdrop panggung, apparel, dan merchandise eksklusif acara.",
    overview:
      "PT Warna Timur Kreasindo mengembangkan sistem identitas merek dan acara terpadu untuk BNI Asset Management Loyalty Program & Golf Tournament—mencakup logo, backdrop panggung skala besar, banner lapangan, hingga merchandise peserta.",
  },
  "buma-corporate-branding-exhibition": {
    title: "BUMA — Corporate Branding, Armada & Pameran",
    summary:
      "Implementasi visual korporasi menyeluruh mencakup desain booth pameran, branding armada kendaraan, billboard, roll-up banner, dan media sosial.",
    overview:
      "Untuk BUMA, PT Warna Timur Kreasindo mengeksekusi sistem komunikasi korporasi lintas titik kontak mulai dari ruang pameran, livery kendaraan operasional, billboard luar ruang, hingga konten media sosial.",
  },
  "industrial-fabrication-photography": {
    title: "Fotografi Industri, Teknik & Fabrikasi",
    summary:
      "Dokumentasi fotografi lapangan sektor industri dan fabrikasi yang menampilkan ketelitian teknik serta skala operasional.",
    overview:
      "PT Warna Timur Kreasindo memproduksi fotografi industri langsung di lokasi fasilitas fabrikasi dan teknik untuk kebutuhan company profile, laporan tahunan, serta komunikasi korporasi.",
  },
  "corporate-identity-editorial-publications": {
    title: "Identitas Korporasi & Publikasi Cetak Editorial",
    summary:
      "Sistem identitas perusahaan, panduan merek, brosur A4, dan publikasi cetak yang dirancang untuk kejelasan komunikasi institusional.",
    overview:
      "Pilihan karya desain grafis dan publikasi WTK mencakup perangkat identitas korporasi, brosur lipat A4, brand guidelines, dan materi cetak institusional siap produksi.",
  },
  "melodi-untuk-bumi-event-campaign": {
    title: "Melodi untuk Bumi & Kampanye Acara Budaya",
    summary:
      "Key visual acara, kampanye media sosial format persegi, poster, serta standing display untuk konser dan acara budaya.",
    overview:
      "PT Warna Timur Kreasindo merancang kampanye visual ekspresif untuk konser dan acara budaya—termasuk Melodi untuk Bumi—yang konsisten dari media sosial digital hingga materi cetak di lokasi acara.",
  },
  "corporate-film-brand-activation": {
    title: "Film Korporasi, Aktivasi Merek & Produksi Acara",
    summary:
      "Produksi video profil perusahaan, konten kampanye merek, dan visual acara untuk berbagai perusahaan dan institusi nasional.",
    overview:
      "Portofolio videografi dan produksi WTK mencakup film profil korporasi, video kampanye media sosial, dan teaser acara untuk berbagai klien seperti Bank Jago, GrabFood, KPK, Sampoerna Training Center, Sinarmas, Total Oil & Gas, Indosat Cisco SD-WAN, dan Dinas Lingkungan Hidup Kota Bogor.",
  },
};

export function getLocalizedProjects(locale: Locale): CaseStudyProject[] {
  if (locale === "en") return PROJECTS;
  return PROJECTS.map((project) => {
    const override = ID_PROJECT_OVERRIDES[project.slug];
    return override ? { ...project, ...override } : project;
  });
}

export function getLocalizedProjectBySlug(
  slug: string,
  locale: Locale
): CaseStudyProject | undefined {
  return getLocalizedProjects(locale).find((p) => p.slug === slug);
}

export function getLocalizedNextProject(
  slug: string,
  locale: Locale
): CaseStudyProject {
  const list = getLocalizedProjects(locale);
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return list[0];
  return list[(idx + 1) % list.length];
}
