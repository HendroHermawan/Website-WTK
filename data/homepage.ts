export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  aspect: "16/10" | "4/5";
  colSpan: "lg:col-span-7" | "lg:col-span-5";
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ApproachStep {
  index: string;
  phase: string;
  title: string;
  description: string;
}

export interface JournalArticle {
  id: string;
  index: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
}

export const SITE_INFO = {
  legalName: "PT Warna Timur Kreasindo",
  shortName: "WTK",
  tagline: "Creative Innovation Space",
  email: "hello@[placeholder-wtk-domain].com",
  phone: "+62 [Placeholder Phone]",
  location: "[Placeholder Studio Address], Indonesia",
  operatingHours: "Mon — Fri, 09:00 — 18:00 WIB",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/warnatimur/" },
    { label: "LinkedIn", href: "#contact" },
    { label: "Behance", href: "#contact" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Work", href: "/work" },
  { index: "02", label: "Services", href: "/#services" },
  { index: "03", label: "About", href: "/#about" },
  { index: "04", label: "Journal", href: "/#journal" },
  { index: "05", label: "Contact", href: "/#contact" },
];

export const HERO_CONTENT = {
  eyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
  headlineLines: ["Creative Ideas.", "Meaningful Impact."],
  subheadline:
    "We transform ideas into compelling visual experiences, brands and communication.",
  primaryCta: {
    label: "Explore Our Work",
    href: "#work",
  },
  secondaryCta: {
    label: "Start a Project",
    href: "#contact",
  },
  image: "/images/hero-studio.jpg",
  imageAlt:
    "Minimalist travertine creative studio table with editorial monographs and architectural light",
  caption: "00 / STUDIO EDITORIAL — [PLACEHOLDER: FEATURED SHOWCASE]",
} as const;

export const SELECTED_WORKS: ProjectItem[] = [
  {
    id: "case-study-01",
    index: "01",
    title: "Corporate Identity & Editorial Print System",
    client: "[Placeholder: Corporate Client A]",
    category: "Brand Identity",
    year: "2026",
    summary:
      "[Placeholder: Comprehensive visual identity architecture, typographic guidelines, and tactile print collateral designed for institutional clarity.]",
    challenge:
      "[Placeholder: Outlining the client's need for a cohesive, contemporary visual identity capable of scaling across corporate communications and physical touchpoints.]",
    approach:
      "[Placeholder: Developed a Swiss-inspired grid system, restrained neutral palette, and bespoke print specifications to establish lasting visual authority.]",
    deliverables: [
      "Brand Strategy",
      "Visual Identity",
      "Stationery System",
      "Brand Guidelines",
    ],
    image: "/images/work-01-brand.jpg",
    imageAlt:
      "Minimalist luxury brand identity stationery arranged on warm pale limestone",
    aspect: "16/10",
    colSpan: "lg:col-span-7",
  },
  {
    id: "case-study-02",
    index: "02",
    title: "Architectural Monograph & Publication Design",
    client: "[Placeholder: Cultural / Design Client B]",
    category: "Graphic Design",
    year: "2026",
    summary:
      "[Placeholder: Art-directed hardcover publication and exhibition typography balancing disciplined grids with quiet visual pacing.]",
    challenge:
      "[Placeholder: Translating complex multi-year archival documentation into an accessible, collector-grade editorial monograph.]",
    approach:
      "[Placeholder: Structured around modular typographic hierarchies, generous margins, and tactile uncoated paper stocks.]",
    deliverables: [
      "Art Direction",
      "Editorial Layout",
      "Print Production",
      "Typography",
    ],
    image: "/images/work-02-editorial.jpg",
    imageAlt:
      "Open minimalist architectural monograph resting on matte charcoal plinth",
    aspect: "4/5",
    colSpan: "lg:col-span-5",
  },
  {
    id: "case-study-03",
    index: "03",
    title: "Commercial Still-Life & Campaign Direction",
    client: "[Placeholder: Lifestyle Brand C]",
    category: "Photography & Videography",
    year: "2025",
    summary:
      "[Placeholder: Sculptural product photography and motion art direction crafted for multi-channel brand launch campaigns.]",
    challenge:
      "[Placeholder: Elevating product perception through atmospheric, gallery-grade visual storytelling rather than conventional commercial imagery.]",
    approach:
      "[Placeholder: Combined natural stone textures, controlled directional lighting, and disciplined framing across still photography and campaign films.]",
    deliverables: [
      "Art Direction",
      "Commercial Photography",
      "Campaign Film",
      "Retouching",
    ],
    image: "/images/work-03-campaign.jpg",
    imageAlt:
      "Sculptural amber glass vessels and raw stone blocks in minimalist studio lighting",
    aspect: "4/5",
    colSpan: "lg:col-span-5",
  },
  {
    id: "case-study-04",
    index: "04",
    title: "Spatial Exhibition & Digital Communication",
    client: "[Placeholder: Enterprise Client D]",
    category: "Brand Identity & Digital Marketing",
    year: "2025",
    summary:
      "[Placeholder: Unified environmental branding, spatial wayfinding, and digital campaign rollout for a flagship corporate showcase.]",
    challenge:
      "[Placeholder: Creating seamless continuity between physical exhibition architecture and digital audience touchpoints.]",
    approach:
      "[Placeholder: Designed a single modular visual language bridging large-scale architectural signage and targeted digital campaign assets.]",
    deliverables: [
      "Spatial Branding",
      "Campaign Strategy",
      "Digital Assets",
      "Visual System",
    ],
    image: "/images/work-04-spatial.jpg",
    imageAlt:
      "Minimalist contemporary gallery space with warm concrete walls and skylight beam",
    aspect: "16/10",
    colSpan: "lg:col-span-7",
  },
];

export const ABOUT_CONTENT = {
  index: "02 / ABOUT STUDIO",
  heading: "Design rooted in clarity, craft, and strategic intent.",
  lead: "PT Warna Timur Kreasindo (WTK) is a multidisciplinary creative design studio partnering with organizations and ambitious businesses to build enduring brands and visual communication.",
  body: "[Placeholder: Extended studio profile — describe WTK's founding perspective, multidisciplinary team culture, and commitment to combining editorial rigor with practical business outcomes for corporate and commercial clients.]",
  principles: [
    {
      label: "Perspective",
      value: "Strategy before aesthetics",
    },
    {
      label: "Craft",
      value: "Editorial precision in every detail",
    },
    {
      label: "Partnership",
      value: "Built for long-term brand equity",
    },
  ],
  image: "/images/studio-about.jpg",
  imageAlt:
    "Sunlit minimalist creative design studio interior with oak worktable and material samples",
} as const;

export const SERVICES_LIST: ServiceItem[] = [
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
];

export const APPROACH_STEPS: ApproachStep[] = [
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
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "journal-01",
    index: "01",
    category: "Brand Systems",
    date: "[Placeholder: Date]",
    readTime: "4 min read",
    title: "Why Restraint Remains the Strongest Signal in Corporate Branding",
    excerpt:
      "[Placeholder: An editorial reflection on how disciplined typography, whitespace, and clear visual hierarchy build institutional trust.]",
    body: [
      "[Placeholder: Opening paragraph exploring why loud visual trends fade quickly while structured, editorial brand systems retain authority over decades.]",
      "[Placeholder: Second paragraph discussing practical applications of Swiss design principles—modular grids, deliberate contrast, and tactile material choices—in modern corporate communication.]",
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
      "[Placeholder: Notes from the studio on crafting cohesive photographic narratives that align seamlessly with brand identity.]",
    body: [
      "[Placeholder: Opening paragraph on treating commercial photography as an integral part of the brand system rather than an afterthought.]",
      "[Placeholder: Second paragraph covering pre-production art direction, lighting consistency, and tonal discipline across digital and print formats.]",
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
      "[Placeholder: How tactile design sensibilities inform clearer, calmer, and more memorable digital experiences.]",
    body: [
      "[Placeholder: Opening paragraph examining how editorial print traditions—proportion, rhythm, and typographic clarity—translate directly into responsive digital interfaces.]",
      "[Placeholder: Second paragraph on building unified creative assets that perform consistently from executive monographs to digital campaigns.]",
    ],
    image: "/images/journal-03.jpg",
    imageAlt:
      "Minimalist geometric paper cutouts casting architectural shadows on neutral surface",
  },
];

export const CONTACT_CTA_CONTENT = {
  eyebrow: "06 / START A CONVERSATION",
  headline: "Have a project in mind? Let's create something meaningful.",
  subcopy:
    "Tell us about your upcoming brand, campaign, or communication initiative. We partner with corporate teams and growing businesses.",
  buttonLabel: "Start a Project",
} as const;
