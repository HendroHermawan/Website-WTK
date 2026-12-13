export const PROJECT_CATEGORIES = [
  "All",
  "Branding & Identity",
  "Corporate Communication",
  "Photography",
  "Videography",
  "Editorial & Publication",
  "Digital Campaign",
] as const;

export type ProjectCategory = Exclude<
  (typeof PROJECT_CATEGORIES)[number],
  "All"
>;

export interface GalleryFrame {
  src: string;
  alt: string;
  caption: string;
  layout: "full" | "wide" | "narrow" | "half";
}

export interface CaseStudyProject {
  slug: string;
  index: string;
  isDemo: boolean;
  title: string;
  client: string;
  sector: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  overview: string;
  backgroundAndChallenge: string[];
  creativeStrategy: {
    headline: string;
    points: string[];
  };
  visualExploration: {
    summary: string;
    pillars: { label: string; detail: string }[];
    images: { src: string; alt: string; caption: string }[];
  };
  finalOutcome: {
    summary: string;
    highlights: { label: string; value: string }[];
  };
  deliverables: string[];
  coverImage: string;
  coverAlt: string;
  aspect: "16/10" | "4/5";
  gallery: GalleryFrame[];
  featured: boolean;
}

export const VERIFIED_CLIENTS = [
  { name: "Bank Indonesia", logo: "/images/wtk/clients/bi.png" },
  { name: "BRI", logo: "/images/wtk/clients/bri.png" },
  { name: "BUMA", logo: "/images/wtk/clients/buma.png" },
  { name: "OMRON", logo: "/images/wtk/clients/omron.png" },
  { name: "IPB University", logo: "/images/wtk/clients/ipb.png" },
  { name: "UNDP", logo: "/images/wtk/clients/undp.png" },
  { name: "Palm Hill", logo: "/images/wtk/clients/palmhill.png" },
  { name: "ASPGI", logo: "/images/wtk/clients/aspgi.png" },
] as const;

export const PROJECTS: CaseStudyProject[] = [
  {
    slug: "bni-loyalty-golf-tournament",
    index: "01",
    isDemo: false,
    title: "BNI Asset Management — Loyalty Program & Golf Tournament",
    client: "BNI Asset Management",
    sector: "Banking & Asset Management",
    category: "Branding & Identity",
    year: "WTK Archive",
    summary:
      "Comprehensive loyalty program visual identity, tournament key visuals, stage backdrop, apparel, and premium event merchandise.",
    overview:
      "PT Warna Timur Kreasindo developed a unified branding and event identity system for BNI Asset Management's Loyalty Program and Golf Tournament—spanning logo design, large-format stage backdrops, banners, and bespoke tournament merchandise.",
    backgroundAndChallenge: [
      "Corporate golf and client loyalty events require a refined, cohesive brand presence across both large-scale outdoor installations and tactile personal merchandise.",
      "WTK was entrusted to unify the event identity across stage backdrops, horizontal banners, embroidered apparel, golf gloves, and gift packaging under a single recognizable visual system.",
    ],
    creativeStrategy: {
      headline: "Cohesive institutional elegance from stage to merchandise.",
      points: [
        "Created a dedicated BNI Loyalty Program emblem aligned with corporate brand equity.",
        "Translated the visual language across large-format venue backdrops and field signage.",
        "Extended brand consistency into tactile participant merchandise including apparel, gloves, and paper bags.",
      ],
    },
    visualExploration: {
      summary:
        "Visual exploration balanced corporate authority with the open, refined atmosphere of an executive golf tournament across print and fabric applications.",
      pillars: [
        {
          label: "Event Identity",
          detail: "Custom loyalty program mark and modular tournament graphics.",
        },
        {
          label: "Venue Presence",
          detail: "High-visibility stage backdrop and horizontal course banners.",
        },
        {
          label: "Merchandise Craft",
          detail: "Coordinated apparel, golf gloves, and bespoke gift bags.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/bni-golf-1.jpg",
          alt: "BNI Asset Management Golf Tournament visual application",
          caption: "01 — Tournament visual identity & event collateral",
        },
        {
          src: "/images/wtk/portfolio/bni-golf-2.jpg",
          alt: "BNI Asset Management Golf Tournament graphic system",
          caption: "02 — Extended event graphics and signage system",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Delivered a complete end-to-end event branding suite covering logo assets, stage backdrops, course banners, and participant merchandise ready for production.",
      highlights: [
        { label: "Client", value: "BNI Asset Management" },
        { label: "Scope", value: "Event Identity & Collateral" },
        { label: "Deliverables", value: "Backdrop, Signage & Merch" },
      ],
    },
    deliverables: [
      "Event Logo & Identity",
      "Stage Backdrop Design",
      "Horizontal Banners",
      "Apparel & Merchandise Mockups",
    ],
    coverImage: "/images/wtk/portfolio/bni-backdrop.jpg",
    coverAlt: "BNI Asset Management Loyalty Program & Golf Tournament backdrop design",
    aspect: "16/10",
    featured: true,
    gallery: [
      {
        src: "/images/wtk/portfolio/bni-backdrop.jpg",
        alt: "BNI Loyalty Program main stage backdrop",
        caption: "01 — Main stage backdrop key visual",
        layout: "full",
      },
      {
        src: "/images/wtk/portfolio/bni-golf-1.jpg",
        alt: "BNI Golf Tournament collateral layout",
        caption: "02 — Tournament communication plate",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/bni-golf-2.jpg",
        alt: "BNI Golf Tournament event visuals",
        caption: "03 — Venue & participant touchpoints",
        layout: "half",
      },
    ],
  },
  {
    slug: "buma-corporate-branding-exhibition",
    index: "02",
    isDemo: false,
    title: "BUMA — Corporate Branding, Fleet & Exhibition System",
    client: "BUMA (PT Bukit Makmur Mandiri Utama)",
    sector: "Mining & Heavy Industry",
    category: "Corporate Communication",
    year: "WTK Archive",
    summary:
      "Multi-touchpoint corporate visual rollout covering exhibition booths, vehicle fleet livery, billboards, roll-up banners, and social media.",
    overview:
      "For BUMA, PT Warna Timur Kreasindo executed a wide-ranging corporate communication system bridging physical exhibition spaces, operational vehicle branding, outdoor billboards, stationery, and digital social media layouts.",
    backgroundAndChallenge: [
      "Large industrial enterprises communicate across diverse physical environments—from trade exhibition halls and highway billboards to operational fleet vehicles and corporate offices.",
      "The objective was to maintain unmistakable brand consistency and bold legibility across every physical and digital format.",
    ],
    creativeStrategy: {
      headline: "Industrial clarity scaled across booths, fleets, and campaigns.",
      points: [
        "Designed modular exhibition booth concepts engineered for high-traffic corporate events.",
        "Adapted corporate identity graphics cleanly onto operational fleets (double cabin, MPV, minibus, and Elf units).",
        "Aligned print collateral, billboards, posters, and social media grids under one cohesive graphic system.",
      ],
    },
    visualExploration: {
      summary:
        "Design studies tested viewing distances, structural booth sightlines, and vehicle contour alignment to ensure sharp brand presence in real-world industrial and exhibition settings.",
      pillars: [
        {
          label: "Exhibition Booth",
          detail: "3D spatial booth architecture and illuminated brand headers.",
        },
        {
          label: "Fleet Livery",
          detail: "Custom vehicle wraps tailored to operational fleet proportions.",
        },
        {
          label: "Campaign Rollout",
          detail: "Unified billboards, roll-up stands, posters, and social media.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/buma-backdrop.jpg",
          alt: "BUMA corporate event backdrop design",
          caption: "01 — Corporate event backdrop & graphic architecture",
        },
        {
          src: "/images/wtk/portfolio/buma-fleet.jpg",
          alt: "BUMA operational double cabin vehicle branding",
          caption: "02 — Operational fleet livery application",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Delivered a production-ready corporate communication package spanning exhibition booths, fleet branding, outdoor media, stationery, and digital social assets.",
      highlights: [
        { label: "Client", value: "BUMA" },
        { label: "Touchpoints", value: "Booth, Fleet, OOH & Social" },
        { label: "Discipline", value: "Corporate Communication" },
      ],
    },
    deliverables: [
      "Exhibition Booth Design",
      "Vehicle Fleet Branding",
      "Event Backdrops & Billboards",
      "Social Media & Print Collateral",
    ],
    coverImage: "/images/wtk/portfolio/buma-booth-1.jpg",
    coverAlt: "BUMA corporate exhibition booth design by WTK",
    aspect: "4/5",
    featured: true,
    gallery: [
      {
        src: "/images/wtk/portfolio/buma-booth-1.jpg",
        alt: "BUMA exhibition booth 3D visualization",
        caption: "01 — Exhibition booth design concept",
        layout: "wide",
      },
      {
        src: "/images/wtk/portfolio/buma-fleet.jpg",
        alt: "BUMA double cabin fleet branding",
        caption: "02 — Double cabin fleet livery",
        layout: "narrow",
      },
      {
        src: "/images/wtk/portfolio/buma-backdrop.jpg",
        alt: "BUMA corporate stage backdrop",
        caption: "03 — Large-format corporate backdrop",
        layout: "full",
      },
    ],
  },
  {
    slug: "industrial-fabrication-photography",
    index: "03",
    isDemo: false,
    title: "Industrial Engineering & Fabrication Photography",
    client: "Industrial & Engineering Sector",
    sector: "Engineering & Manufacturing",
    category: "Photography",
    year: "WTK Archive",
    summary:
      "On-site industrial and fabrication documentation capturing heavy engineering precision, human craftsmanship, and operational scale.",
    overview:
      "PT Warna Timur Kreasindo produced on-location industrial photography showcasing engineering facilities, fabrication workflows, and technical teams for corporate profiles, annual reports, and company communications.",
    backgroundAndChallenge: [
      "Active industrial and fabrication sites present challenging lighting conditions, tight safety protocols, and visually complex environments.",
      "The photography needed to capture authentic operational reality while achieving crisp editorial composition worthy of executive publications.",
    ],
    creativeStrategy: {
      headline: "Authentic industrial documentation with editorial discipline.",
      points: [
        "Focused on dramatic natural and workshop light to highlight steel textures and machinery scale.",
        "Balanced wide architectural facility shots with focused human-in-action fabrication frames.",
        "Delivered consistent tonal grading tailored for both corporate print reports and digital profiles.",
      ],
    },
    visualExploration: {
      summary:
        "Shooting angles prioritized clean structural geometry, safety-compliant framing, and high-resolution detail across fabrication floors.",
      pillars: [
        {
          label: "On-Site Direction",
          detail: "Live industrial workflow capture without disrupting operations.",
        },
        {
          label: "Composition",
          detail: "Architectural framing emphasizing scale and technical rigor.",
        },
        {
          label: "Post-Production",
          detail: "Controlled contrast and color grading for corporate print & web.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/industrial-2.jpg",
          alt: "Industrial fabrication floor commercial photography",
          caption: "01 — Fabrication floor technical documentation",
        },
        {
          src: "/images/wtk/portfolio/industrial-3.jpg",
          alt: "Industrial engineering facility photography by WTK",
          caption: "02 — Engineering scale & operational framing",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Produced a high-resolution industrial image library ready for corporate company profiles, annual reports, exhibitions, and digital platforms.",
      highlights: [
        { label: "Discipline", value: "Industrial Photography" },
        { label: "Usage", value: "Company Profile & Reports" },
        { label: "Format", value: "High-Res Print & Digital" },
      ],
    },
    deliverables: [
      "On-Site Industrial Photography",
      "Art Direction & Framing",
      "Retouching & Color Grading",
      "Corporate Image Library",
    ],
    coverImage: "/images/wtk/portfolio/industrial-1.jpg",
    coverAlt: "Industrial engineering and fabrication photography by WTK",
    aspect: "4/5",
    featured: true,
    gallery: [
      {
        src: "/images/wtk/portfolio/industrial-1.jpg",
        alt: "Industrial photography plate 1",
        caption: "01 — Primary industrial documentation frame",
        layout: "full",
      },
      {
        src: "/images/wtk/portfolio/industrial-2.jpg",
        alt: "Industrial photography plate 2",
        caption: "02 — Fabrication workflow detail",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/industrial-3.jpg",
        alt: "Industrial photography plate 3",
        caption: "03 — Facility & engineering perspective",
        layout: "half",
      },
    ],
  },
  {
    slug: "corporate-identity-editorial-publications",
    index: "04",
    isDemo: false,
    title: "Corporate Identity & Editorial Print Collateral",
    client: "Corporate & Institutional Partners",
    sector: "Corporate & Institutional",
    category: "Editorial & Publication",
    year: "WTK Archive",
    summary:
      "Corporate identity systems, brand guidelines, A4 brochures, and editorial publications crafted for clear institutional communication.",
    overview:
      "A curated selection of WTK's graphic design and publication work—encompassing corporate identity stationery, multi-panel A4 brochures, brand guidelines manuals, and institutional publications.",
    backgroundAndChallenge: [
      "Corporate brochures and identity kits frequently need to present dense institutional information while remaining inviting, structured, and easy to scan.",
      "WTK approached each publication with structured grids, clear typographic hierarchy, and clean print-ready production specifications.",
    ],
    creativeStrategy: {
      headline: "Structured editorial hierarchy for clear corporate storytelling.",
      points: [
        "Built modular grid templates balancing executive copy, photography, and key visual callouts.",
        "Unified front-cover impact with crisp interior information architecture.",
        "Prepared press-ready artwork aligned with commercial offset and digital print standards.",
      ],
    },
    visualExploration: {
      summary:
        "Layout iterations explored visual rhythm across multi-page brochures, corporate identity collateral, and institutional book covers.",
      pillars: [
        {
          label: "Grid & Layout",
          detail: "Clean editorial structure for effortless readability.",
        },
        {
          label: "Identity Cohesion",
          detail: "Consistent brand marks, typography, and color discipline.",
        },
        {
          label: "Print Readiness",
          detail: "Exact bleed, fold, and color-profile production accuracy.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/graphic-brochure-front.jpg",
          alt: "A4 corporate brochure front cover layout by WTK",
          caption: "01 — A4 corporate brochure front side layout",
        },
        {
          src: "/images/wtk/portfolio/graphic-brochure-inside.jpg",
          alt: "A4 corporate brochure interior spread layout by WTK",
          caption: "02 — Brochure interior spread & information hierarchy",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Delivered cohesive corporate identity kits and print-ready brochures supporting institutional marketing and stakeholder communication.",
      highlights: [
        { label: "Discipline", value: "Editorial & Print Design" },
        { label: "Formats", value: "Identity Kits & Brochures" },
        { label: "Production", value: "Print-Ready Artwork" },
      ],
    },
    deliverables: [
      "Corporate Identity Collateral",
      "Brochure & Editorial Layout",
      "Brand Guidelines Documentation",
      "Print Production Files",
    ],
    coverImage: "/images/wtk/portfolio/graphic-corp-id.jpg",
    coverAlt: "Corporate identity design and print collateral by WTK",
    aspect: "16/10",
    featured: true,
    gallery: [
      {
        src: "/images/wtk/portfolio/graphic-corp-id.jpg",
        alt: "Corporate identity design overview",
        caption: "01 — Corporate identity collateral suite",
        layout: "full",
      },
      {
        src: "/images/wtk/portfolio/graphic-brochure-front.jpg",
        alt: "Brochure front side design",
        caption: "02 — A4 brochure cover design",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/graphic-brochure-inside.jpg",
        alt: "Brochure inside spread design",
        caption: "03 — A4 brochure interior spread",
        layout: "half",
      },
    ],
  },
  {
    slug: "melodi-untuk-bumi-event-campaign",
    index: "05",
    isDemo: false,
    title: "Melodi untuk Bumi & Cultural Event Campaigns",
    client: "Cultural & Event Partners",
    sector: "Culture, Arts & Live Events",
    category: "Digital Campaign",
    year: "WTK Archive",
    summary:
      "Integrated event key visuals, square social media campaigns, posters, and standing banners for live concerts and cultural showcases.",
    overview:
      "PT Warna Timur Kreasindo crafted expressive visual campaigns for live cultural events and concerts—including Melodi untuk Bumi—translating one key visual seamlessly across digital social feeds, event posters, and physical venue displays.",
    backgroundAndChallenge: [
      "Cultural and live music campaigns must capture emotional resonance instantly on crowded social feeds while scaling cleanly to large physical venue posters and standing banners.",
      "WTK developed distinctive, high-contrast key visuals engineered for both square digital placements and vertical print signage.",
    ],
    creativeStrategy: {
      headline: "Expressive key visuals built for both digital feeds and live venues.",
      points: [
        "Created memorable hero artwork tailored to each event's musical and cultural theme.",
        "Formatted cohesive square campaign series (1440×1440) for rapid social media rollout.",
        "Extended campaign continuity into physical posters and venue standing displays.",
      ],
    },
    visualExploration: {
      summary:
        "Campaign artwork explored expressive typography, layered color palettes, and clear event hierarchy so dates, performers, and venues read effortlessly on mobile screens.",
      pillars: [
        {
          label: "Key Visual",
          detail: "Distinctive campaign art direction anchored on cultural storytelling.",
        },
        {
          label: "Digital Rollout",
          detail: "High-impact square social assets for announcements and countdowns.",
        },
        {
          label: "Venue Collateral",
          detail: "Coordinated print posters and 60×180 standing displays.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/event-melodi-2.jpg",
          alt: "Melodi untuk Bumi digital campaign visual variant",
          caption: "01 — Melodi untuk Bumi social campaign rollout",
        },
        {
          src: "/images/wtk/portfolio/event-anc-1.jpg",
          alt: "Event communication visual series by WTK",
          caption: "02 — Multi-format event digital visual series",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Delivered complete digital and physical event campaign toolkits supporting ticket promotions, social engagement, and on-site event branding.",
      highlights: [
        { label: "Campaign", value: "Melodi untuk Bumi & Events" },
        { label: "Channels", value: "Social Media & Venue Print" },
        { label: "Discipline", value: "Digital Campaign" },
      ],
    },
    deliverables: [
      "Event Key Visual",
      "Social Media Campaign Kit",
      "Event Posters",
      "Standing Banner & Venue Displays",
    ],
    coverImage: "/images/wtk/portfolio/event-melodi-1.jpg",
    coverAlt: "Melodi untuk Bumi digital event campaign artwork by WTK",
    aspect: "4/5",
    featured: false,
    gallery: [
      {
        src: "/images/wtk/portfolio/event-melodi-1.jpg",
        alt: "Melodi untuk Bumi primary campaign poster",
        caption: "01 — Melodi untuk Bumi primary key visual",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/event-melodi-2.jpg",
        alt: "Melodi untuk Bumi secondary campaign visual",
        caption: "02 — Digital campaign variation",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/event-anc-1.jpg",
        alt: "Live event visual series",
        caption: "03 — Event communication asset",
        layout: "full",
      },
    ],
  },
  {
    slug: "corporate-film-brand-activation",
    index: "06",
    isDemo: false,
    title: "Corporate Film, Brand Activation & Event Production",
    client: "Enterprise, Banking & Public Sector",
    sector: "Multi-Sector Video & Production",
    category: "Videography",
    year: "WTK Archive",
    summary:
      "Video production, brand activation films, corporate profiles, and live event visuals for leading national brands and institutions.",
    overview:
      "PT Warna Timur Kreasindo's videography and production portfolio spans corporate profile films, social media video campaigns, and event teasers produced for organizations including Bank Jago, GrabFood, KPK, Sampoerna Training Center, Sinarmas, Total Oil & Gas, Indosat Cisco SD-WAN, and Dinas Lingkungan Hidup Kota Bogor.",
    backgroundAndChallenge: [
      "Corporate and institutional audiences expect clear storytelling, strong production values, and tailored video formats—from formal executive profiles and anti-corruption education films to fast-paced social media activations.",
      "WTK manages end-to-end production from concept development and filming to motion direction, editing, and multi-channel delivery.",
    ],
    creativeStrategy: {
      headline: "Purposeful visual storytelling tailored to every audience and screen.",
      points: [
        "Structured clear narrative arcs for corporate profiles, training films, and public awareness campaigns.",
        "Produced dynamic teaser and event-opening visuals for large-scale corporate gatherings and concerts.",
        "Adapted master edits into platform-ready digital and social media video formats.",
      ],
    },
    visualExploration: {
      summary:
        "Production frames combine live event energy, clean corporate cinematography, and cohesive on-screen motion graphics.",
      pillars: [
        {
          label: "Corporate & Institutional",
          detail: "Company profiles, training films, and public-sector communications.",
        },
        {
          label: "Brand & Social Content",
          detail: "Campaign video support for consumer and digital brands.",
        },
        {
          label: "Event Visuals",
          detail: "Opening videos, concert teasers, and videotron motion assets.",
        },
      ],
      images: [
        {
          src: "/images/wtk/portfolio/event-02.jpg",
          alt: "Live production and event visual showcase by WTK",
          caption: "01 — Event production & visual execution",
        },
        {
          src: "/images/wtk/portfolio/event-03.jpg",
          alt: "Stage and event documentation by WTK",
          caption: "02 — Multi-channel event & film production",
        },
      ],
    },
    finalOutcome: {
      summary:
        "Delivered a broad archive of corporate films, campaign teasers, event openers, and digital video content across banking, FMCG, energy, telecommunications, and public institutions.",
      highlights: [
        { label: "Sectors", value: "Banking, Energy, FMCG & Gov" },
        { label: "Formats", value: "Profile, Teaser & Social" },
        { label: "Discipline", value: "Videography & Production" },
      ],
    },
    deliverables: [
      "Corporate Profile Films",
      "Brand & Social Video Content",
      "Event Opening & Teaser Videos",
      "Post-Production & Motion Graphics",
    ],
    coverImage: "/images/wtk/portfolio/event-01.jpg",
    coverAlt: "WTK corporate film, brand activation, and event production showcase",
    aspect: "16/10",
    featured: false,
    gallery: [
      {
        src: "/images/wtk/portfolio/event-01.jpg",
        alt: "WTK event and video production frame 1",
        caption: "01 — Event & production visual documentation",
        layout: "full",
      },
      {
        src: "/images/wtk/portfolio/event-02.jpg",
        alt: "WTK event and video production frame 2",
        caption: "02 — Brand activation & stage atmosphere",
        layout: "half",
      },
      {
        src: "/images/wtk/portfolio/event-03.jpg",
        alt: "WTK event and video production frame 3",
        caption: "03 — Live production highlight",
        layout: "half",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudyProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): CaseStudyProject {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
