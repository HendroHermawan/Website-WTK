"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  DEMO_SITE_SETTINGS,
  DEMO_PROJECTS,
  DEMO_SERVICES,
  DEMO_JOURNAL,
} from "@/lib/cms/demo-data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type {
  CmsSiteSettings,
  CmsProject,
  CmsService,
  CmsJournalArticle,
} from "@/lib/cms/types";

interface CmsLiveState {
  settings: CmsSiteSettings;
  projects: CmsProject[];
  services: CmsService[];
  journal: CmsJournalArticle[];
  loaded: boolean;
}

const DEFAULT_STATE: CmsLiveState = {
  settings: DEMO_SITE_SETTINGS,
  projects: DEMO_PROJECTS,
  services: DEMO_SERVICES,
  journal: DEMO_JOURNAL,
  loaded: false,
};

const CmsLiveContext = createContext<CmsLiveState>(DEFAULT_STATE);

export function CmsLiveProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsLiveState>(DEFAULT_STATE);

  useEffect(() => {
    let active = true;
    fetch("/api/cms/public", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setState({
          settings: data.settings ?? DEMO_SITE_SETTINGS,
          projects:
            Array.isArray(data.projects) && data.projects.length > 0
              ? data.projects
              : DEMO_PROJECTS,
          services:
            Array.isArray(data.services) && data.services.length > 0
              ? data.services
              : DEMO_SERVICES,
          journal:
            Array.isArray(data.journal) && data.journal.length > 0
              ? data.journal
              : DEMO_JOURNAL,
          loaded: true,
        });
      })
      .catch(() => {
        // Keep static defaults cleanly on offline/error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <CmsLiveContext.Provider value={state}>{children}</CmsLiveContext.Provider>
  );
}

export function useCmsSettings(): CmsSiteSettings {
  return useContext(CmsLiveContext).settings;
}

export function useCmsProjects(): CmsProject[] {
  return useContext(CmsLiveContext).projects;
}

const ID_SERVICES_TRANSLATIONS: Record<
  string,
  { title: string; summary: string; deliverables: string[] }
> = {
  "01": {
    title: "Produksi Kreatif & Visual",
    summary:
      "Kami mengubah gagasan menjadi pengalaman visual yang kuat melalui pemikiran strategis, konsep inovatif, dan produksi profesional. Dari tahap brainstorming hingga eksekusi akhir, kami menciptakan konten visual yang mengomunikasikan identitas merek Anda.",
    deliverables: [
      "Pengembangan Konsep Kreatif & Arahan Seni",
      "Visual Storytelling",
      "Pengembangan Kampanye Kreatif",
      "Strategi Visual & Arahan Identitas",
      "Moodboard & Referensi Visual",
      "Perencanaan & Eksekusi Produksi",
      "Konsultasi & Arahan Kreatif",
    ],
  },
  "02": {
    title: "Fotografi & Videografi",
    summary:
      "Kami merekam cerita, momen, dan pengalaman merek melalui fotografi komersial serta sinematografi profesional untuk kebutuhan korporasi, industri, komersial, dan dokumenter.",
    deliverables: [
      "Fotografi Korporasi & Industri",
      "Fotografi Komersial & Produk",
      "Produksi Video Korporasi",
      "Video Company Profile & Merek",
      "Film Dokumenter & Storytelling",
      "Fotografi & Videografi Acara",
      "Sinematografi Udara & Drone",
      "Editing Video, Color Grading & Finishing",
    ],
  },
  "03": {
    title: "Konten Digital & Media Sosial",
    summary:
      "Kami merancang konten digital dan strategi komunikasi yang membantu merek terhubung dengan audiens secara autentik, memperkuat kehadiran digital, interaksi, dan konsistensi identitas.",
    deliverables: [
      "Strategi Konten Digital",
      "Manajemen Media Sosial",
      "Desain Visual Media Sosial",
      "Kreasi & Produksi Konten",
      "Reels, Shorts & Konten Motion",
      "Copywriting & Pesan Kreatif",
      "Pengembangan Kampanye Digital",
      "Kalender & Perencanaan Konten",
    ],
  },
  "04": {
    title: "Branding & Desain Grafis",
    summary:
      "Kami membangun identitas merek yang berkarakter melalui desain terarah dan komunikasi visual yang konsisten, mulai dari pengembangan logo hingga sistem visual menyeluruh.",
    deliverables: [
      "Pengembangan Identitas Merek",
      "Desain Logo & Identitas Visual",
      "Panduan Merek & Sistem Desain",
      "Desain Grafis Korporasi",
      "Materi Pemasaran & Promosi",
      "Desain Editorial & Publikasi",
      "Infografis & Desain Informasi",
      "Desain Kemasan & Merchandise",
    ],
  },
  "05": {
    title: "Periklanan & Produksi Komersial",
    summary:
      "Kami menghasilkan produksi iklan dan kampanye komersial yang memadukan konsep kreatif, pesan strategis, serta eksekusi sinematik untuk menarik perhatian dan membangun koneksi merek.",
    deliverables: [
      "Konsep & Pengembangan Iklan",
      "TVC & Iklan Digital",
      "Produksi Kampanye Merek",
      "Video Korporasi & Promosi",
      "Iklan Produk & Layanan",
      "Motion Graphics & Animasi",
      "Aset Visual Kampanye",
      "Pascaproduksi & Final Delivery",
    ],
  },
  "06": {
    title: "Perencanaan & Manajemen Acara",
    summary:
      "Kami menghadirkan perencanaan dan manajemen acara menyeluruh dengan memadukan konsep kreatif, koordinasi strategis, dan eksekusi profesional untuk menciptakan pengalaman berkesan.",
    deliverables: [
      "Pengembangan Konsep & Arahan Kreatif Acara",
      "Perencanaan & Manajemen Proyek Acara",
      "Produksi Acara & Koordinasi Teknis",
      "Desain Panggung, Booth & Venue",
      "Produksi Audio Visual & Multimedia",
      "Manajemen Talent, Vendor & Kru",
      "Koordinasi & Eksekusi di Lokasi",
      "Dokumentasi & Laporan Pasca-Acara",
    ],
  },
  "07": {
    title: "Pameran, Booth & Desain Ruang",
    summary:
      "Kami merancang dan membangun ruang fisik yang mengomunikasikan identitas merek secara kuat—dari konsep 3D hingga fabrikasi dan instalasi untuk pengalaman pengunjung yang berkesan.",
    deliverables: [
      "Konsep & Desain Pameran",
      "Desain & Fabrikasi Booth Kustom",
      "Desain Interior & Spasial",
      "Area Aktivasi Merek & Display",
      "Visualisasi & Rendering 3D",
      "Signage & Grafis Lingkungan",
      "Desain Furnitur & Display",
      "Produksi, Instalasi & Pembongkaran",
    ],
  },
  "08": {
    title: "Komunikasi Korporasi & Dokumentasi",
    summary:
      "Kami membantu organisasi mengomunikasikan visi, aktivitas, dan pencapaian melalui materi komunikasi korporasi yang jelas serta dokumentasi profesional untuk meningkatkan reputasi perusahaan.",
    deliverables: [
      "Materi Komunikasi Korporasi",
      "Company Profile & Presentasi Korporasi",
      "Desain Laporan Tahunan & Keberlanjutan",
      "Komunikasi ESG & CSR",
      "Dokumentasi Acara Korporasi",
      "Dokumentasi Industri & Operasional",
      "Materi Komunikasi Internal",
      "Corporate Storytelling & Publikasi",
    ],
  },
};

export function useCmsServices(): CmsService[] {
  const { services } = useContext(CmsLiveContext);
  const pathname = usePathname();
  const isIndonesian = pathname === "/id" || pathname?.startsWith("/id/");

  if (!isIndonesian) {
    return services;
  }

  return services.map((svc) => {
    const idCopy = ID_SERVICES_TRANSLATIONS[svc.indexCode];
    if (!idCopy) return svc;
    return {
      ...svc,
      title: idCopy.title,
      summary: idCopy.summary,
      deliverables: idCopy.deliverables,
    };
  });
}

export function useCmsJournal(): CmsJournalArticle[] {
  return useContext(CmsLiveContext).journal;
}

export function useCmsHomepage() {
  const { settings } = useContext(CmsLiveContext);
  const pathname = usePathname();
  const raw = settings.homepage ?? DEMO_SITE_SETTINGS.homepage!;
  const isIndonesian = pathname === "/id" || pathname?.startsWith("/id/");

  if (!isIndonesian) {
    return raw;
  }

  const idDict = getDictionary("id");
  return {
    ...raw,
    heroEyebrow: idDict.hero.eyebrow,
    heroHeadlineLine1: idDict.hero.headlineLines[0],
    heroHeadlineLine2: idDict.hero.headlineLines[1],
    heroSubheadline: idDict.hero.subheadline,
    studioHeadlineLine1: idDict.studioIntro.headlineLines[0],
    studioHeadlineLine2: idDict.studioIntro.headlineLines[1],
    studioLead: idDict.studioIntro.lead,
    studioBody: idDict.studioIntro.body,
    studioPhilosophyHeading:
      "Ketika ketajaman strategi bertemu arahan seni yang ekspresif.",
    studioPrinciples: idDict.studioIntro.principles,
    servicesHeadline: idDict.disciplines.headline,
    servicesDescription: idDict.disciplines.description,
    processHeadline: idDict.process.headlineLines.join(" "),
    processDescription: idDict.process.description,
    processSteps: idDict.process.steps,
    showreelHeadline: "Karya Gerak & Produksi Film Pilihan.",
    showreelDescription:
      "Cuplikan produksi film korporasi, aktivasi brand, dan pengalaman visual yang digarap oleh PT Warna Timur Kreasindo.",
    contactHeadline: "Punya Proyek atau Ide? Mari Wujudkan Bersama.",
    footerDescription: idDict.footer.description,
    ctaHeadlineTop: idDict.contactCta.headlineTop,
    ctaHeadlineHighlight: idDict.contactCta.headlineHighlight,
    ctaSubcopy: idDict.contactCta.subcopy,
  };
}
