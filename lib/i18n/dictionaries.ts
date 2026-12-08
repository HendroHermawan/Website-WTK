import type { Locale } from "./config";
import type {
  ServiceItem,
  ApproachStep,
  JournalArticle,
} from "@/data/homepage";
import type { CaseStudyProject, ProjectCategory } from "@/data/projects";
import { PROJECTS } from "@/data/projects";

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  brandTagline: string;
  nav: {
    work: string;
    services: string;
    about: string;
    journal: string;
    contact: string;
    menu: string;
    close: string;
    startProject: string;
  };
  hero: {
    eyebrow: string;
    disciplineTag: string;
    headlineLines: [string, string];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    caption: string;
    scrollCue: string;
  };
  selectedWorks: {
    indexLabel: string;
    title: string;
    description: string;
    viewAll: string;
  };
  about: {
    indexLabel: string;
    heading: string;
    lead: string;
    body: string;
    captionRight: string;
    principles: { label: string; value: string }[];
    approachLink: string;
    credentialsBtn: string;
  };
  servicesSection: {
    indexLabel: string;
    title: string;
    description: string;
    countLabel: string;
    deliverablesLabel: string;
    inquirePrefix: string;
    items: ServiceItem[];
  };
  approach: {
    indexLabel: string;
    title: string;
    description: string;
    countLabel: string;
    steps: ApproachStep[];
  };
  journal: {
    indexLabel: string;
    title: string;
    description: string;
    actionLabel: string;
    readLabel: string;
    modalNote: string;
    articles: JournalArticle[];
  };
  contactCta: {
    eyebrow: string;
    headline: string;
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
    work: "Work",
    services: "Services",
    about: "About",
    journal: "Journal",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    startProject: "Start a Project",
  },
  hero: {
    eyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
    disciplineTag: "BRANDING • EDITORIAL • VISUAL COMMUNICATION",
    headlineLines: ["Creative Ideas.", "Meaningful Impact."],
    subheadline:
      "We transform ideas into compelling visual experiences, brands and communication.",
    primaryCta: "Explore Our Work",
    secondaryCta: "Start a Project",
    caption: "00 / STUDIO EDITORIAL — [PLACEHOLDER: FEATURED SHOWCASE]",
    scrollCue: "SCROLL TO EXPLORE ↓",
  },
  selectedWorks: {
    indexLabel: "01 / SELECTED WORKS",
    title: "Curated work shaped by clarity and craft.",
    description:
      "Selected commissions across brand identity, editorial print, photography, and digital campaigns.",
    viewAll: "View All Works",
  },
  about: {
    indexLabel: "02 / ABOUT STUDIO",
    heading: "Design rooted in clarity, craft, and strategic intent.",
    lead: "PT Warna Timur Kreasindo (WTK) is a creative innovation space partnering with organizations and ambitious businesses to build enduring brands and visual communication.",
    body: "[Placeholder: Extended studio profile — describe WTK's founding perspective, multidisciplinary team culture, and commitment to combining editorial rigor with practical business outcomes for corporate and commercial clients.]",
    captionRight: "INNOVATION SPACE",
    principles: [
      { label: "Perspective", value: "Strategy before aesthetics" },
      { label: "Craft", value: "Editorial precision in every detail" },
      { label: "Partnership", value: "Built for long-term brand equity" },
    ],
    approachLink: "Explore Our Creative Approach",
    credentialsBtn: "Request Studio Credentials",
  },
  servicesSection: {
    indexLabel: "03 / SERVICES",
    title: "Six integrated disciplines under one roof.",
    description:
      "From foundational brand architecture to visual production and digital campaigns, each discipline operates with cohesive art direction.",
    countLabel: "06 CAPABILITIES",
    deliverablesLabel: "Key Deliverables",
    inquirePrefix: "Inquire about",
    items: [
      {
        index: "01",
        title: "Brand Identity",
        summary:
          "Cohesive identity systems that define how organizations look, speak, and endure across every touchpoint.",
        deliverables: [
          "Brand Strategy & Positioning",
          "Logo & Visual Systems",
          "Typography & Color Architecture",
          "Comprehensive Brand Guidelines",
        ],
      },
      {
        index: "02",
        title: "Graphic Design",
        summary:
          "Editorial print, corporate publications, packaging, and visual communication executed with Swiss-inspired clarity.",
        deliverables: [
          "Annual Reports & Monographs",
          "Packaging & Print Collateral",
          "Presentation & Corporate Decks",
          "Environmental & Exhibition Graphics",
        ],
      },
      {
        index: "03",
        title: "Photography",
        summary:
          "Art-directed commercial, architectural, editorial, and product photography tailored to each brand's visual language.",
        deliverables: [
          "Campaign & Editorial Shoots",
          "Product & Still-Life Photography",
          "Corporate & Architectural Documentation",
          "Post-Production & Color Grading",
        ],
      },
      {
        index: "04",
        title: "Videography",
        summary:
          "Purposeful brand films, corporate profiles, and visual narratives crafted from concept through final cut.",
        deliverables: [
          "Brand & Campaign Films",
          "Corporate Profile Videos",
          "Motion Direction & Editing",
          "Social & Digital Cutdowns",
        ],
      },
      {
        index: "05",
        title: "Illustration",
        summary:
          "Bespoke illustration systems and editorial artwork that bring distinctive character and clarity to brand storytelling.",
        deliverables: [
          "Custom Brand Illustration Systems",
          "Editorial & Campaign Artwork",
          "Iconography & Visual Metaphors",
          "Packaging & Print Illustrations",
        ],
      },
      {
        index: "06",
        title: "Digital Marketing",
        summary:
          "Strategic creative campaigns and digital communication designed to connect brands with the right audience.",
        deliverables: [
          "Creative Campaign Direction",
          "Social Media Visual Systems",
          "Digital Launch Collateral",
          "Content Strategy & Performance Assets",
        ],
      },
    ],
  },
  approach: {
    indexLabel: "04 / CREATIVE APPROACH",
    title: "A disciplined process from discovery to delivery.",
    description:
      "Every engagement follows a clear, collaborative structure that keeps strategic intent and visual craft aligned at every milestone.",
    countLabel: "04 PHASES",
    steps: [
      {
        index: "01",
        phase: "Discovery",
        title: "Listening & Context",
        description:
          "We begin by understanding your organization, audience, competitive landscape, and commercial objectives through focused research and stakeholder alignment.",
      },
      {
        index: "02",
        phase: "Strategy",
        title: "Direction & Architecture",
        description:
          "Insights are distilled into a clear creative brief, positioning framework, and visual direction—ensuring every design decision serves a strategic purpose.",
      },
      {
        index: "03",
        phase: "Design",
        title: "Craft & Iteration",
        description:
          "We translate direction into cohesive visual systems, photography, typography, and communication assets with disciplined attention to hierarchy and detail.",
      },
      {
        index: "04",
        phase: "Delivery",
        title: "Execution & Continuity",
        description:
          "Final deliverables are handed over with thorough documentation, production-ready specifications, and ongoing support to maintain consistency at scale.",
      },
    ],
  },
  journal: {
    indexLabel: "05 / FEATURED JOURNAL",
    title: "Perspectives on branding, craft, and visual culture.",
    description:
      "Essays, studio notes, and creative insights from the team at PT Warna Timur Kreasindo.",
    actionLabel: "EDITORIAL INSIGHTS",
    readLabel: "Read Insight",
    modalNote:
      "DEMO editorial preview. Full journal articles can be managed through the WTK Admin CMS.",
    articles: [
      {
        id: "journal-01",
        index: "01",
        category: "Brand Systems",
        date: "[Placeholder: Date]",
        readTime: "4 min read",
        title: "Why Restraint Remains the Strongest Signal in Corporate Branding",
        excerpt:
          "[DEMO: An editorial reflection on how disciplined typography, whitespace, and clear visual hierarchy build institutional trust.]",
        body: [
          "[DEMO: Opening paragraph exploring why loud visual trends fade quickly while structured, editorial brand systems retain authority over decades.]",
          "[DEMO: Second paragraph discussing practical applications of Swiss design principles—modular grids, deliberate contrast, and tactile material choices—in modern corporate communication.]",
        ],
        image: "/images/journal-01.jpg",
        imageAlt:
          "Minimalist paper swatches, color cards, and matte black ruler on pale stone desk",
      },
      {
        id: "journal-02",
        index: "02",
        category: "Art Direction",
        date: "[Placeholder: Date]",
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
        date: "[Placeholder: Date]",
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
    eyebrow: "06 / START A CONVERSATION",
    headline: "Have a project in mind? Let's create something meaningful.",
    subcopy:
      "Tell us about your upcoming brand, campaign, or communication initiative. We partner with corporate teams and growing businesses.",
    buttonLabel: "Start a Project",
  },
  footer: {
    description:
      "PT Warna Timur Kreasindo — Creative Innovation Space transforming ideas into compelling visual experiences, brands, and communication.",
    navHeading: "Navigation",
    contactHeading: "Contact & Location",
    socialHeading: "Social Channels",
    backToTop: "Back to top",
    rights: "All rights reserved.",
  },
  workPage: {
    eyebrow: "PORTFOLIO ARCHIVE — PT WARNA TIMUR KREASINDO",
    demoBadge: "DEMO CASE STUDIES",
    title: "Selected Works.",
    lead: "A curated body of work spanning branding, editorial design, photography, film, illustration, and digital campaigns.",
    demoNote:
      "Note: Entries below use clearly labeled DEMO data until official WTK client projects are supplied.",
    allLabel: "All",
    showingPrefix: "SHOWING",
    ofLabel: "OF",
    viewCaseStudy: "View Case Study",
    categoryLabels: {
      Branding: "Branding",
      "Graphic Design": "Graphic Design",
      Photography: "Photography",
      Videography: "Videography",
      Illustration: "Illustration",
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
      "PT Warna Timur Kreasindo (WTK) is a creative innovation space transforming ideas into compelling visual experiences, brands, and communication.",
    workTitle: "Work",
    workDescription:
      "Explore selected works and editorial case studies by PT Warna Timur Kreasindo (WTK) across Branding, Graphic Design, Photography, Videography, Illustration, and Digital Campaign.",
  },
};

const ID_DICTIONARY: SiteDictionary = {
  locale: "id",
  htmlLang: "id",
  brandTagline: "Creative Innovation Space",
  nav: {
    work: "Karya",
    services: "Layanan",
    about: "Tentang",
    journal: "Jurnal",
    contact: "Kontak",
    menu: "Menu",
    close: "Tutup",
    startProject: "Mulai Proyek",
  },
  hero: {
    eyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
    disciplineTag: "BRANDING • EDITORIAL • KOMUNIKASI VISUAL",
    headlineLines: ["Ide Kreatif.", "Dampak Bermakna."],
    subheadline:
      "Kami mengubah gagasan menjadi pengalaman visual, identitas merek, dan komunikasi yang kuat serta relevan.",
    primaryCta: "Jelajahi Karya Kami",
    secondaryCta: "Mulai Proyek",
    caption: "00 / EDITORIAL STUDIO — [PLACEHOLDER: KARYA UNGGULAN]",
    scrollCue: "GULIR KE BAWAH ↓",
  },
  selectedWorks: {
    indexLabel: "01 / KARYA TERPILIH",
    title: "Karya terkurasi dengan kejelasan dan ketelitian.",
    description:
      "Pilihan studi kasus lintas disiplin mulai dari identitas merek, publikasi editorial, fotografi, hingga kampanye digital.",
    viewAll: "Lihat Semua Karya",
  },
  about: {
    indexLabel: "02 / TENTANG STUDIO",
    heading: "Desain yang bertumpu pada kejelasan, ketelitian, dan strategi.",
    lead: "PT Warna Timur Kreasindo (WTK) adalah Creative Innovation Space yang bermitra dengan korporasi dan bisnis untuk membangun merek serta komunikasi visual yang berdaya tahan.",
    body: "[Placeholder: Profil lengkap studio — jelaskan perspektif pendirian WTK, kultur kerja multidisiplin, serta komitmen menggabungkan ketajaman editorial dengan hasil bisnis nyata bagi klien korporasi dan komersial.]",
    captionRight: "RUANG INOVASI KREATIF",
    principles: [
      { label: "Perspektif", value: "Strategi mendahului estetika" },
      { label: "Ketelitian", value: "Presisi editorial di setiap detail" },
      { label: "Kemitraan", value: "Dirancang untuk ekuitas merek jangka panjang" },
    ],
    approachLink: "Pelajari Pendekatan Kreatif Kami",
    credentialsBtn: "Minta Profil Studio",
  },
  servicesSection: {
    indexLabel: "03 / LAYANAN",
    title: "Enam disiplin terpadu dalam satu atap.",
    description:
      "Dari fondasi arsitektur merek hingga produksi visual dan kampanye digital, setiap disiplin bekerja di bawah arahan kreatif yang utuh.",
    countLabel: "06 KAPABILITAS",
    deliverablesLabel: "Lingkup Hasil Kerja",
    inquirePrefix: "Diskusikan layanan",
    items: [
      {
        index: "01",
        title: "Brand Identity",
        summary:
          "Sistem identitas menyeluruh yang membentuk cara organisasi tampil, berkomunikasi, dan diingat di setiap titik kontak.",
        deliverables: [
          "Strategi & Positioning Merek",
          "Logo & Sistem Visual",
          "Arsitektur Tipografi & Warna",
          "Panduan Merek (Brand Guidelines)",
        ],
      },
      {
        index: "02",
        title: "Graphic Design",
        summary:
          "Publikasi editorial, laporan tahunan korporasi, kemasan, dan komunikasi visual dengan ketajaman ala desain Swiss.",
        deliverables: [
          "Laporan Tahunan & Monograf",
          "Kemasan & Materi Cetak",
          "Presentasi & Deck Korporasi",
          "Grafis Ruang & Pameran",
        ],
      },
      {
        index: "03",
        title: "Photography",
        summary:
          "Fotografi komersial, arsitektural, editorial, dan produk dengan pengarahan artistik yang selaras dengan bahasa visual merek.",
        deliverables: [
          "Pemotretan Kampanye & Editorial",
          "Fotografi Produk & Still-Life",
          "Dokumentasi Korporasi & Arsitektur",
          "Pascaproduksi & Color Grading",
        ],
      },
      {
        index: "04",
        title: "Videography",
        summary:
          "Film merek, profil perusahaan, dan narasi visual terarah yang dikerjakan dari konsep hingga penyuntingan akhir.",
        deliverables: [
          "Film Merek & Kampanye",
          "Video Profil Perusahaan",
          "Pengarahan Motion & Editing",
          "Format Adaptasi Digital & Sosial",
        ],
      },
      {
        index: "05",
        title: "Illustration",
        summary:
          "Sistem ilustrasi khusus dan karya editorial yang menghadirkan karakter autentik serta memperjelas cerita merek.",
        deliverables: [
          "Sistem Ilustrasi Merek Khusus",
          "Karya Editorial & Kampanye",
          "Ikonografi & Metafora Visual",
          "Ilustrasi Kemasan & Cetak",
        ],
      },
      {
        index: "06",
        title: "Digital Marketing",
        summary:
          "Kampanye kreatif strategis dan komunikasi digital yang dirancang untuk menghubungkan merek dengan audiens yang tepat.",
        deliverables: [
          "Arahan Kampanye Kreatif",
          "Sistem Visual Media Sosial",
          "Materi Peluncuran Digital",
          "Strategi Konten & Aset Performa",
        ],
      },
    ],
  },
  approach: {
    indexLabel: "04 / PENDEKATAN KREATIF",
    title: "Proses kerja terukur dari eksplorasi hingga implementasi.",
    description:
      "Setiap proyek dijalankan melalui struktur kolaboratif yang jelas agar tujuan strategis dan kualitas visual selalu selaras.",
    countLabel: "04 TAHAPAN",
    steps: [
      {
        index: "01",
        phase: "Discovery",
        title: "Riset & Pemahaman Konteks",
        description:
          "Kami memulai dengan memahami organisasi, audiens, lanskap industri, dan target bisnis Anda melalui riset terfokus dan diskusi pemangku kepentingan.",
      },
      {
        index: "02",
        phase: "Strategy",
        title: "Arah & Arsitektur Kreatif",
        description:
          "Temuan dirumuskan menjadi brief kreatif, kerangka positioning, dan arahan visual yang tegas sehingga setiap keputusan desain punya dasar strategis.",
      },
      {
        index: "03",
        phase: "Design",
        title: "Perancangan & Ketelitian",
        description:
          "Arahan diterjemahkan ke dalam sistem visual, fotografi, tipografi, dan materi komunikasi dengan perhatian disiplin terhadap hierarki dan detail.",
      },
      {
        index: "04",
        phase: "Delivery",
        title: "Eksekusi & Keberlanjutan",
        description:
          "Hasil akhir diserahkan lengkap dengan dokumentasi, spesifikasi siap produksi, dan dukungan penerapan agar konsistensi tetap terjaga.",
      },
    ],
  },
  journal: {
    indexLabel: "05 / JURNAL PILIHAN",
    title: "Perspektif seputar branding, ketelitian, dan budaya visual.",
    description:
      "Esai, catatan studio, dan wawasan kreatif dari tim PT Warna Timur Kreasindo.",
    actionLabel: "WAWASAN EDITORIAL",
    readLabel: "Baca Artikel",
    modalNote:
      "Pratinjau artikel DEMO. Artikel jurnal lengkap dapat dikelola melalui WTK Admin CMS.",
    articles: [
      {
        id: "journal-01",
        index: "01",
        category: "Sistem Merek",
        date: "[Placeholder: Tanggal]",
        readTime: "4 mnt baca",
        title: "Mengapa Kesederhanaan Tetap Menjadi Sinyal Terkuat dalam Branding Korporasi",
        excerpt:
          "[DEMO: Refleksi editorial mengenai bagaimana tipografi disiplin, ruang kosong, dan hierarki visual membangun kepercayaan institusional.]",
        body: [
          "[DEMO: Paragraf pembuka yang mengulas mengapa tren visual yang ramai cepat usang, sementara sistem merek editorial yang terstruktur tetap berwibawa dalam jangka panjang.]",
          "[DEMO: Paragraf kedua mengenai penerapan praktis prinsip desain Swiss—grid modular, kontras terukur, dan pemilihan material cetak—dalam komunikasi korporasi modern.]",
        ],
        image: "/images/journal-01.jpg",
        imageAlt:
          "Contoh kertas warna netral dan terakota dengan penggaris logam hitam di atas meja batu",
      },
      {
        id: "journal-02",
        index: "02",
        category: "Art Direction",
        date: "[Placeholder: Tanggal]",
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
          "Kamera medium-format hitam matte di atas balok batu travertine dengan bayangan jendela",
      },
      {
        id: "journal-03",
        index: "03",
        category: "Strategi Visual",
        date: "[Placeholder: Tanggal]",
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
          "Komposisi potongan kertas geometris berlapis dengan bayangan arsitektural di permukaan netral",
      },
    ],
  },
  contactCta: {
    eyebrow: "06 / MULAI DISKUSI",
    headline: "Punya rencana proyek? Mari ciptakan sesuatu yang bermakna.",
    subcopy:
      "Ceritakan kebutuhan merek, kampanye, atau komunikasi bisnis Anda. Kami bermitra dengan tim korporasi dan bisnis yang sedang bertumbuh.",
    buttonLabel: "Mulai Proyek",
  },
  footer: {
    description:
      "PT Warna Timur Kreasindo — Creative Innovation Space yang mengubah gagasan menjadi pengalaman visual, merek, dan komunikasi yang bermakna.",
    navHeading: "Navigasi",
    contactHeading: "Kontak & Lokasi",
    socialHeading: "Media Sosial",
    backToTop: "Kembali ke atas",
    rights: "Hak cipta dilindungi.",
  },
  workPage: {
    eyebrow: "ARSIP PORTOFOLIO — PT WARNA TIMUR KREASINDO",
    demoBadge: "STUDI KASUS DEMO",
    title: "Karya Terpilih.",
    lead: "Kurasi karya lintas disiplin mencakup branding, desain grafis, fotografi, videografi, ilustrasi, dan kampanye digital.",
    demoNote:
      "Catatan: Daftar di bawah menggunakan data DEMO yang ditandai jelas hingga proyek resmi klien WTK tersedia.",
    allLabel: "Semua",
    showingPrefix: "MENAMPILKAN",
    ofLabel: "DARI",
    viewCaseStudy: "Lihat Studi Kasus",
    categoryLabels: {
      Branding: "Branding",
      "Graphic Design": "Desain Grafis",
      Photography: "Fotografi",
      Videography: "Videografi",
      Illustration: "Ilustrasi",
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
      "PT Warna Timur Kreasindo (WTK) adalah Creative Innovation Space yang mengubah gagasan menjadi pengalaman visual, merek, dan komunikasi yang bermakna.",
    workTitle: "Karya & Portofolio",
    workDescription:
      "Jelajahi karya pilihan dan studi kasus editorial PT Warna Timur Kreasindo (WTK) pada bidang Branding, Desain Grafis, Fotografi, Videografi, Ilustrasi, dan Kampanye Digital.",
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === "id" ? ID_DICTIONARY : EN_DICTIONARY;
}

/**
 * Localized project summaries & case-study framing.
 * English uses the canonical DEMO records; Indonesian adapts titles/summaries naturally while preserving DEMO labels.
 */
const ID_PROJECT_OVERRIDES: Record<
  string,
  Partial<Pick<CaseStudyProject, "title" | "summary" | "overview">>
> = {
  "corporate-identity-editorial-system": {
    title: "Sistem Identitas Korporasi & Cetak Editorial",
    summary:
      "DEMO: Arsitektur identitas visual menyeluruh, panduan tipografi, dan perangkat cetak taktil untuk kejelasan komunikasi institusional.",
    overview:
      "DEMO: Pembaruan identitas korporasi menyeluruh untuk menyatukan komunikasi eksekutif, materi fisik, dan tata kelola merek dalam satu sistem visual Swiss yang tenang dan berwibawa.",
  },
  "architectural-monograph-publication": {
    title: "Monograf Arsitektur & Desain Publikasi",
    summary:
      "DEMO: Publikasi sampul keras dan tipografi pameran dengan pengarahan artistik yang menyeimbangkan grid disiplin serta ritme visual tenang.",
    overview:
      "DEMO: Sistem publikasi editorial yang menerjemahkan arsip dokumentasi arsitektur lintas tahun ke dalam buku monograf berkelas kolektor dan grafis pameran.",
  },
  "sculptural-still-life-photography": {
    title: "Fotografi Still-Life & Produk Skulptural",
    summary:
      "DEMO: Fotografi still-life terarah yang mengeksplorasi batu alam, kaca amber, dan pencahayaan studio direksional yang presisi.",
    overview:
      "DEMO: Seri fotografi komersial terpadu untuk mengangkat cerita kualitas material produk di lookbook, materi pers, dan kanal digital utama.",
  },
  "brand-film-architectural-narrative": {
    title: "Film Merek & Narasi Visual Arsitektur",
    summary:
      "DEMO: Pengarahan film merek bertempo tenang yang menangkap atmosfer arsitektur, ketelitian craft, dan kehadiran ruang.",
    overview:
      "DEMO: Konsep film korporasi dan merek dari storyboard hingga color grading untuk presentasi investor, peluncuran proyek, dan kanal digital.",
  },
  "editorial-illustration-visual-system": {
    title: "Ilustrasi Editorial & Sistem Visual Abstrak",
    summary:
      "DEMO: Sistem ilustrasi geometris dan taktil khusus yang menjembatani kepekaan cetak seni rupa dengan cerita editorial modern.",
    overview:
      "DEMO: Bahasa ilustrasi modular untuk laporan tahunan, tajuk artikel editorial, serta edisi cetak terbatas yang memiliki karakter kuat.",
  },
  "spatial-exhibition-digital-campaign": {
    title: "Pameran Ruang & Kampanye Digital Terpadu",
    summary:
      "DEMO: Penyelarasan branding ruang pameran, narasi peluncuran, dan aset kampanye digital terarah untuk acara unggulan korporasi.",
    overview:
      "DEMO: Kampanye peluncuran terintegrasi yang menghubungkan pengalaman ruang fisik dengan komunikasi digital di web, media sosial, dan pers.",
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
