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

export const PROJECTS: CaseStudyProject[] = [
  {
    slug: "corporate-identity-editorial-system",
    index: "01",
    isDemo: true,
    title: "Corporate Identity & Editorial Print System",
    client: "DEMO — Corporate Holding Group",
    sector: "Corporate & Architecture",
    category: "Branding & Identity",
    year: "2026",
    summary:
      "DEMO: Comprehensive visual identity architecture, typographic guidelines, and tactile stationery crafted for institutional clarity.",
    overview:
      "DEMO: A complete corporate rebranding exercise designed to unify executive communications, physical collateral, and brand governance under a calm, authoritative Swiss visual system.",
    backgroundAndChallenge: [
      "DEMO: As the organization expanded across multiple business units, its visual communications had grown fragmented across inconsistent templates, typography, and print materials.",
      "DEMO: The primary challenge was establishing a single disciplined identity framework capable of signaling institutional maturity while remaining flexible enough for both formal corporate reporting and contemporary digital channels.",
    ],
    creativeStrategy: {
      headline: "Authority through restraint and structural precision.",
      points: [
        "Consolidated brand architecture into one typographic and grid-led visual language.",
        "Replaced ornamental graphics with tactile materiality, blind debossing, and hairline structural rules.",
        "Built a modular identity manual enabling internal teams to deploy assets with zero visual drift.",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Explorations focused on uncoated cotton stocks, warm architectural limestone neutrals, and disciplined Swiss proportions paired with a single burnt-terracotta accent.",
      pillars: [
        {
          label: "Typography",
          detail: "Neo-grotesque primary sans paired with technical monospace indexing.",
        },
        {
          label: "Materiality",
          detail: "Uncoated 400gsm warm off-white cotton board with blind debossing.",
        },
        {
          label: "Grid System",
          detail: "12-column modular layout applied across print and digital collateral.",
        },
      ],
      images: [
        {
          src: "/images/journal-01.jpg",
          alt: "Warm neutral and terracotta paper swatches with black metal ruler on stone desk",
          caption: "DEMO — Color palette & tactile paper stock calibration",
        },
        {
          src: "/images/hero-studio.jpg",
          alt: "Travertine table with linen books and paper swatches in morning light",
          caption: "DEMO — Monograph proportion & print binding study",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Delivered a cohesive corporate identity suite ready for organization-wide rollout, elevating brand perception across stakeholder presentations, print publications, and executive touchpoints.",
      highlights: [
        { label: "System Scope", value: "Full Identity & Governance" },
        { label: "Touchpoints", value: "Print, Stationery & Digital" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Brand Strategy",
      "Visual Identity System",
      "Executive Stationery",
      "Brand Guidelines Manual",
    ],
    coverImage: "/images/work-01-brand.jpg",
    coverAlt:
      "Minimalist luxury brand identity stationery arranged on warm pale limestone",
    aspect: "16/10",
    featured: true,
    gallery: [
      {
        src: "/images/work-01-brand.jpg",
        alt: "Embossed stationery suite and terracotta linen book spine on limestone",
        caption: "01 — Primary stationery and blind-debossed folder suite (DEMO)",
        layout: "full",
      },
      {
        src: "/images/journal-01.jpg",
        alt: "Paper swatches and color system study",
        caption: "02 — Tactile material palette and tonal hierarchy (DEMO)",
        layout: "half",
      },
      {
        src: "/images/studio-about.jpg",
        alt: "Minimalist studio review environment",
        caption: "03 — Physical print proofing in natural daylight (DEMO)",
        layout: "half",
      },
    ],
  },
  {
    slug: "architectural-monograph-publication",
    index: "02",
    isDemo: true,
    title: "Architectural Monograph & Publication Design",
    client: "DEMO — Cultural Design Foundation",
    sector: "Architecture & Culture",
    category: "Editorial & Publication",
    year: "2026",
    summary:
      "DEMO: Art-directed hardcover publication and exhibition typography balancing disciplined Swiss grids with quiet visual pacing.",
    overview:
      "DEMO: An editorial publication system translating multi-year architectural documentation into a collector-grade hardcover monograph and accompanying exhibition graphics.",
    backgroundAndChallenge: [
      "DEMO: Archival architectural drawings, essays, and photography existed across disparate formats with varying tonal qualities and densities of technical information.",
      "DEMO: The objective was to create an editorial rhythm where dense scholarly essays and large-scale photography coexist with effortless legibility and museum-grade pacing.",
    ],
    creativeStrategy: {
      headline: "Editorial pacing that lets architecture breathe.",
      points: [
        "Established strict asymmetrical spread templates alternating full-bleed plates with airy typographic columns.",
        "Introduced monospaced marginalia for architectural drawings, dates, and index references.",
        "Paired warm uncoated text stock with satin-coated photographic inserts for tactile contrast.",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Early layout dummies tested margin ratios, thread-sewn lay-flat binding, and high-contrast caption systems to maintain clarity across 240+ pages.",
      pillars: [
        {
          label: "Grid Rhythm",
          detail: "6-column asymmetric editorial spread with wide outer thumb margins.",
        },
        {
          label: "Binding Craft",
          detail: "Exposed Smyth-sewn spine with terracotta woven bookmark ribbon.",
        },
        {
          label: "Hierarchy",
          detail: "Clear separation between curatorial voice and technical captions.",
        },
      ],
      images: [
        {
          src: "/images/work-02-editorial.jpg",
          alt: "Open minimalist architectural monograph on matte charcoal plinth",
          caption: "DEMO — Hardcover spread & ribbon marker prototype",
        },
        {
          src: "/images/journal-03.jpg",
          alt: "Layered geometric paper study with crisp shadows",
          caption: "DEMO — Cover geometry & shadow proportion study",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Produced a cohesive print publication and exhibition graphic toolkit designed for collectors, institutions, and architectural press.",
      highlights: [
        { label: "Format", value: "Hardcover Monograph" },
        { label: "Production", value: "Offset Print & Foil Stamping" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Editorial Art Direction",
      "Publication Layout",
      "Typography System",
      "Print Supervision",
    ],
    coverImage: "/images/work-02-editorial.jpg",
    coverAlt:
      "Open minimalist architectural monograph resting on matte charcoal plinth",
    aspect: "4/5",
    featured: true,
    gallery: [
      {
        src: "/images/work-02-editorial.jpg",
        alt: "Architectural monograph resting on charcoal plinth",
        caption: "01 — Finished monograph edition in gallery light (DEMO)",
        layout: "wide",
      },
      {
        src: "/images/hero-studio.jpg",
        alt: "Editorial table with stacked linen books",
        caption: "02 — Edition staging and tactile cover finish (DEMO)",
        layout: "narrow",
      },
    ],
  },
  {
    slug: "sculptural-still-life-photography",
    index: "03",
    isDemo: true,
    title: "Sculptural Still-Life & Product Photography",
    client: "DEMO — Contemporary Object Atelier",
    sector: "Lifestyle & Retail",
    category: "Photography",
    year: "2025",
    summary:
      "DEMO: Art-directed still-life photography exploring natural stone, amber glass, and controlled directional light.",
    overview:
      "DEMO: A cohesive commercial photography series crafted to elevate product storytelling across lookbooks, press kits, and flagship digital storefronts.",
    backgroundAndChallenge: [
      "DEMO: Standard e-commerce product shots failed to communicate the tactile craftsmanship, weight, and material nuance of the collection.",
      "DEMO: The brand needed an elevated photographic language that felt gallery-worthy while remaining practical for seasonal campaigns and catalog use.",
    ],
    creativeStrategy: {
      headline: "Light and materiality as the primary brand narrative.",
      points: [
        "Constructed bespoke architectural sets using honed travertine and warm plaster backdrops.",
        "Used crisp directional studio lighting to sculpt shadow geometry and glass translucency.",
        "Maintained a strictly controlled warm-neutral color grade across all campaign frames.",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Pre-production tests calibrated shadow hardness, lens compression, and surface reflection across raw stone and hand-blown amber glass.",
      pillars: [
        {
          label: "Lighting",
          detail: "Single hard key light with subtle warm fill for architectural shadows.",
        },
        {
          label: "Set Design",
          detail: "Raw mineral plinths and matte sand surfaces to anchor silhouettes.",
        },
        {
          label: "Color Grade",
          detail: "Consistent filmic neutrality tailored for print and digital lookbooks.",
        },
      ],
      images: [
        {
          src: "/images/journal-02.jpg",
          alt: "Matte black medium-format camera on travertine block",
          caption: "DEMO — Medium-format camera & light metering setup",
        },
        {
          src: "/images/work-03-campaign.jpg",
          alt: "Amber glass vessels and stone blocks in directional studio lighting",
          caption: "DEMO — Still-life composition and shadow framing",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Delivered a unified photographic archive spanning hero campaign visuals, editorial crop variants, and high-resolution print plates.",
      highlights: [
        { label: "Output", value: "Campaign & Lookbook Series" },
        { label: "Format", value: "Medium-Format Digital" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Creative Direction",
      "Set Design & Prop Styling",
      "Still-Life Photography",
      "Retouching & Color Grading",
    ],
    coverImage: "/images/work-03-campaign.jpg",
    coverAlt:
      "Sculptural amber glass vessels and raw stone blocks in minimalist studio lighting",
    aspect: "4/5",
    featured: true,
    gallery: [
      {
        src: "/images/work-03-campaign.jpg",
        alt: "Amber glass and stone still-life composition",
        caption: "01 — Key campaign still-life plate (DEMO)",
        layout: "half",
      },
      {
        src: "/images/journal-02.jpg",
        alt: "Studio camera setup in natural light",
        caption: "02 — Behind-the-lens studio calibration (DEMO)",
        layout: "half",
      },
    ],
  },
  {
    slug: "brand-film-architectural-narrative",
    index: "04",
    isDemo: true,
    title: "Brand Film & Architectural Visual Narrative",
    client: "DEMO — Hospitality & Development Group",
    sector: "Hospitality & Property",
    category: "Videography",
    year: "2026",
    summary:
      "DEMO: Poetic, slow-paced brand film direction capturing architectural atmosphere, craft, and human presence.",
    overview:
      "DEMO: A flagship corporate and brand film concept developed from storyboard through color grading for investor briefings, launch events, and digital channels.",
    backgroundAndChallenge: [
      "DEMO: Conventional corporate profile videos often rely on rushed stock-style montages that fail to differentiate premium architectural developments.",
      "DEMO: The challenge was creating a calm, cinema-grade visual film that conveys spatial quality and brand ethos within a disciplined 90-second runtime.",
    ],
    creativeStrategy: {
      headline: "Measured cinema pacing over noisy corporate clichés.",
      points: [
        "Choreographed locked-off architectural frames and slow dolly movements to mirror editorial photography.",
        "Centered sound design around natural spatial acoustics and restrained minimalist scoring.",
        "Structured modular edit cutdowns (90s hero film, 30s launch teaser, 15s vertical reels).",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Storyboards and lighting tests focused on shifting daylight across plaster surfaces, tactile architectural details, and deliberate negative space for minimal title cards.",
      pillars: [
        {
          label: "Cinematography",
          detail: "2.39:1 widescreen framing with natural daylight continuity.",
        },
        {
          label: "Pacing",
          detail: "Unrushed 4–6 second holds allowing textures and light to register.",
        },
        {
          label: "Titles",
          detail: "Swiss neo-grotesque lower-thirds and chapter cards.",
        },
      ],
      images: [
        {
          src: "/images/work-05-videography.jpg",
          alt: "Minimalist film production studio set with cinema camera and plaster backdrop",
          caption: "DEMO — Studio cinema rig & key light geometry",
        },
        {
          src: "/images/work-04-spatial.jpg",
          alt: "Contemporary concrete gallery with natural skylight beam",
          caption: "DEMO — Architectural location lighting reference",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Produced a cohesive film package tailored for keynote launches, website hero headers, and executive stakeholder presentations.",
      highlights: [
        { label: "Deliverables", value: "90s Hero + Modular Cutdowns" },
        { label: "Resolution", value: "4K Master & Web Optimized" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Film Concept & Storyboard",
      "Directing & Cinematography",
      "Editing & Sound Direction",
      "Color Grading & Cutdowns",
    ],
    coverImage: "/images/work-05-videography.jpg",
    coverAlt:
      "Minimalist architectural film production studio set with matte-black cinema camera",
    aspect: "16/10",
    featured: false,
    gallery: [
      {
        src: "/images/work-05-videography.jpg",
        alt: "Minimalist studio cinema setup",
        caption: "01 — Principal photography set architecture (DEMO)",
        layout: "full",
      },
      {
        src: "/images/work-04-spatial.jpg",
        alt: "Sunlit architectural space",
        caption: "02 — Natural skylight sequence study (DEMO)",
        layout: "wide",
      },
      {
        src: "/images/journal-02.jpg",
        alt: "Camera study on travertine",
        caption: "03 — Optical lens and framing calibration (DEMO)",
        layout: "narrow",
      },
    ],
  },
  {
    slug: "editorial-illustration-visual-system",
    index: "05",
    isDemo: true,
    title: "Editorial Illustration & Abstract Visual System",
    client: "DEMO — Modern Publishing House",
    sector: "Media & Publishing",
    category: "Corporate Communication",
    year: "2025",
    summary:
      "DEMO: Bespoke geometric and tactile illustration system bridging fine-art print sensibility with editorial storytelling.",
    overview:
      "DEMO: A modular illustration language created for annual cultural reports, editorial feature headers, and limited-edition collector prints.",
    backgroundAndChallenge: [
      "DEMO: Abstract strategic topics—culture, innovation, sustainability—often suffer from generic vector stock illustrations that dilute brand distinctiveness.",
      "DEMO: The studio was tasked with crafting a signature illustrative voice that feels art-directed, ownable, and effortlessly adaptable across print and digital.",
    ],
    creativeStrategy: {
      headline: "Geometric clarity meets tactile fine-art warmth.",
      points: [
        "Built a disciplined vocabulary of organic cutouts, architectural forms, and restrained negative space.",
        "Limited the illustration palette to charcoal, warm sand, off-white, and burnt terracotta for instant brand recall.",
        "Created repeatable composition rules so new editorial illustrations stay visually unified over time.",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Physical paper-cut maquettes were photographed under raking sunlight before being refined into high-resolution print and vector-ready editorial compositions.",
      pillars: [
        {
          label: "Form Language",
          detail: "Balanced tension between sharp geometric grids and organic curves.",
        },
        {
          label: "Texture",
          detail: "Fine cotton rag grain preventing sterile digital flatness.",
        },
        {
          label: "Scalability",
          detail: "Works cleanly from spot icons to full-page gallery posters.",
        },
      ],
      images: [
        {
          src: "/images/work-06-illustration.jpg",
          alt: "Minimalist geometric fine-art illustration print framed in oak on travertine plinth",
          caption: "DEMO — Framed gallery print edition study",
        },
        {
          src: "/images/journal-03.jpg",
          alt: "Overhead layered paper cutouts casting sculptural shadows",
          caption: "DEMO — Physical paper-cut shadow maquette",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Established a distinctive, reusable illustration library spanning editorial features, report covers, and physical exhibition prints.",
      highlights: [
        { label: "Library", value: "Modular Editorial Artworks" },
        { label: "Application", value: "Print Covers & Digital" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Illustration Direction",
      "Custom Artwork Series",
      "Editorial Spot Graphics",
      "Print & Digital Guidelines",
    ],
    coverImage: "/images/work-06-illustration.jpg",
    coverAlt:
      "Minimalist editorial fine-art illustration print framed in raw oak on travertine plinth",
    aspect: "4/5",
    featured: false,
    gallery: [
      {
        src: "/images/work-06-illustration.jpg",
        alt: "Framed editorial illustration print",
        caption: "01 — Framed collector edition on cotton rag paper (DEMO)",
        layout: "half",
      },
      {
        src: "/images/journal-03.jpg",
        alt: "Layered geometric paper cutout study",
        caption: "02 — Tactile cutout exploration under daylight (DEMO)",
        layout: "half",
      },
    ],
  },
  {
    slug: "spatial-exhibition-digital-campaign",
    index: "06",
    isDemo: true,
    title: "Spatial Exhibition & Integrated Digital Campaign",
    client: "DEMO — Enterprise Innovation Showcase",
    sector: "Enterprise & Technology",
    category: "Digital Campaign",
    year: "2025",
    summary:
      "DEMO: Unified environmental branding, launch storytelling, and targeted digital campaign assets for a flagship showcase.",
    overview:
      "DEMO: An integrated launch campaign connecting a physical exhibition space with high-impact digital communication across web, social, and corporate press channels.",
    backgroundAndChallenge: [
      "DEMO: Physical brand activations and digital marketing rollouts are frequently executed by separate vendors, resulting in disconnected messaging and aesthetics.",
      "DEMO: The client required a single creative partner to align spatial architecture, key visuals, and digital campaign assets under one sharp editorial narrative.",
    ],
    creativeStrategy: {
      headline: "One visual narrative from gallery floor to digital feed.",
      points: [
        "Anchored the campaign around a bold typographic system and stark architectural photography.",
        "Designed phased digital rollout assets—pre-launch teasers, keynote visuals, and post-event recaps.",
        "Ensured every digital placement preserved editorial whitespace rather than cluttered ad layouts.",
      ],
    },
    visualExploration: {
      summary:
        "DEMO: Spatial renders and digital format matrices were developed in parallel so exhibition monoliths and mobile campaign frames echoed identical proportions.",
      pillars: [
        {
          label: "Campaign Architecture",
          detail: "Three-phase launch cadence: Tease, Reveal, Sustain.",
        },
        {
          label: "Visual Cohesion",
          detail: "Shared typographic grid across spatial signage and digital banners.",
        },
        {
          label: "Channel Readiness",
          detail: "Responsive asset kit for LinkedIn, Instagram, web, and press.",
        },
      ],
      images: [
        {
          src: "/images/work-04-spatial.jpg",
          alt: "Minimalist contemporary gallery space with warm concrete walls",
          caption: "DEMO — Flagship spatial showcase environment",
        },
        {
          src: "/images/hero-studio.jpg",
          alt: "Studio campaign planning table with print layouts",
          caption: "DEMO — Cross-channel asset planning & art direction",
        },
      ],
    },
    finalOutcome: {
      summary:
        "DEMO: Delivered a unified spatial and digital campaign kit that maintained consistent visual authority from pre-launch announcements through exhibition closing.",
      highlights: [
        { label: "Channels", value: "Spatial, Web & Social" },
        { label: "Rollout", value: "3-Phase Launch Campaign" },
        { label: "Status", value: "DEMO Case Study" },
      ],
    },
    deliverables: [
      "Campaign Strategy",
      "Key Visual System",
      "Digital & Social Asset Kit",
      "Spatial & Exhibition Graphics",
    ],
    coverImage: "/images/work-04-spatial.jpg",
    coverAlt:
      "Minimalist contemporary gallery space with warm concrete walls and skylight beam",
    aspect: "16/10",
    featured: true,
    gallery: [
      {
        src: "/images/work-04-spatial.jpg",
        alt: "Contemporary exhibition gallery with skylight beam",
        caption: "01 — Main exhibition space and monolithic display plinth (DEMO)",
        layout: "full",
      },
      {
        src: "/images/work-01-brand.jpg",
        alt: "Press kit and print collateral",
        caption: "02 — Press kit & VIP invitation collateral (DEMO)",
        layout: "half",
      },
      {
        src: "/images/journal-01.jpg",
        alt: "Campaign color and grid calibration",
        caption: "03 — Campaign system specifications (DEMO)",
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
