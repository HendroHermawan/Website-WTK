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
    title: "Merek & Identitas",
    summary:
      "Membangun kehadiran merek strategis yang berkelanjutan. Kami merancang strategi merek, identitas visual, panduan merek, rebranding, hingga identitas korporasi yang berwibawa.",
    deliverables: [
      "Strategi Merek & Positioning Korporasi",
      "Identitas Visual & Desain Logo",
      "Panduan Merek (Brand Guidelines) & Sistem Desain",
      "Rebranding & Pembaruan Identitas Korporasi",
      "Desain Grafis Korporasi & Materi Pemasaran",
      "Desain Kemasan, Seragam & Merchandise",
      "Visual Storytelling & Key Visual Kampanye",
      "Konsultasi Kreatif & Arahan Seni",
    ],
  },
  "02": {
    title: "Konten & Produksi",
    summary:
      "Narasi visual yang sinematik dan menggugah. Kami memproduksi film komersial & korporasi, video produksi, motion graphics, dokumenter, fotografi industri, hingga digital storytelling.",
    deliverables: [
      "Film Korporasi & Video Company Profile",
      "Film Komersial, TVC & Iklan Digital",
      "Produksi Video & Fotografi Industri",
      "Motion Graphics, Animasi & Drone Udara",
      "Film Dokumenter & Digital Storytelling",
      "Pemotretan Produk & Lifestyle Komersial",
      "Dokumentasi Acara & Liputan Eksekutif",
      "Editing Video, Color Grading & Finishing Audio",
    ],
  },
  "03": {
    title: "Komunikasi Korporasi & Keberlanjutan",
    summary:
      "Mengomunikasikan dampak perusahaan dan keberlanjutan secara kredibel. Kami menangani laporan keberlanjutan (ESG), laporan tahunan, komunikasi korporasi, serta desain editorial berdampak.",
    deliverables: [
      "Laporan Keberlanjutan (Sustainability Report / ESG)",
      "Desain & Produksi Laporan Tahunan (Annual Report)",
      "Komunikasi Korporasi & Stakeholder",
      "Desain Editorial, Infografis & Laporan Dampak",
      "Company Profile & Presentasi Eksekutif",
      "Publikasi Korporasi, Majalah & Kalender",
      "Strategi Konten Digital & Sistem Media Sosial",
      "Copywriting & Pesan Strategis Perusahaan",
    ],
  },
  "04": {
    title: "Desain Ruang & Pengalaman",
    summary:
      "Ruang fisik imersif yang menghubungkan merek dengan audiens. Kami merancang dan mengeksekusi booth pameran, ruang pengalaman (experiential space), aktivasi merek, dan lingkungan spasial.",
    deliverables: [
      "Desain & Fabrikasi Booth Pameran Kustom",
      "Ruang Pengalaman (Experiential Space) & Aktivasi Merek",
      "Visualisasi 3D & Rendering Arsitektural",
      "Desain Panggung, Backdrop & Tata Ruang Venue",
      "Desain Interior, Lounge & Lingkungan Spasial",
      "Signage, Wayfinding & Grafis Lingkungan",
      "Produksi Audio Visual, Multimedia & Teknis",
      "Koordinasi Lapangan, Instalasi & Dokumentasi",
    ],
  },
};

export function useCmsServices(): CmsService[] {
  const { services } = useContext(CmsLiveContext);
  const pathname = usePathname();
  const isIndonesian = pathname === "/id" || pathname?.startsWith("/id/");

  const coreServices = services.filter((s) =>
    ["01", "02", "03", "04"].includes(s.indexCode)
  );
  const list = coreServices.length > 0 ? coreServices : services.slice(0, 4);

  if (!isIndonesian) {
    return list;
  }

  return list.map((svc) => {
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
