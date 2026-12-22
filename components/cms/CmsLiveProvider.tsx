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
    title: "Identitas Merek & Desain Kreatif",
    summary:
      "Kami membangun identitas merek dan sistem visual yang berkarakter melalui arahan kreatif strategis dan desain grafis terpadu—dari logo dan panduan merek hingga kemasan, merchandise, serta kampanye visual.",
    deliverables: [
      "Pengembangan Konsep Kreatif & Arahan Seni",
      "Pengembangan Identitas Merek & Desain Logo",
      "Panduan Merek & Sistem Desain Visual",
      "Desain Grafis Korporasi & Materi Pemasaran",
      "Desain Kemasan, Seragam & Merchandise",
      "Visual Storytelling & Key Visual Kampanye",
      "Desain Editorial & Infografis",
      "Konsultasi Kreatif & Arahan Produksi",
    ],
  },
  "02": {
    title: "Fotografi, Film & Produksi Komersial",
    summary:
      "Kami menghidupkan cerita merek melalui fotografi komersial, film korporasi, dan produksi iklan berdaya tarik tinggi—memadukan pesan strategis, sinematografi, motion graphics, hingga pascaproduksi.",
    deliverables: [
      "Fotografi Korporasi, Industri & Komersial",
      "Video Company Profile & Film Merek",
      "Iklan TV (TVC) & Iklan Video Digital",
      "Film Dokumenter & Storytelling",
      "Pemotretan Produk & Lifestyle Komersial",
      "Fotografi & Videografi Acara",
      "Motion Graphics, Animasi & Drone Udara",
      "Editing Video, Color Grading & Finishing Audio",
    ],
  },
  "03": {
    title: "Komunikasi Korporasi & Konten Digital",
    summary:
      "Kami menerjemahkan visi institusi dan narasi merek menjadi publikasi korporasi yang kredibel serta konten digital yang engaging—mencakup laporan keberlanjutan, sistem media sosial, dan kampanye multi-platform.",
    deliverables: [
      "Desain Laporan Tahunan & Keberlanjutan (ESG/CSR)",
      "Company Profile & Presentasi Eksekutif",
      "Publikasi Korporasi, Majalah & Kalender",
      "Strategi Konten Digital & Perencanaan Editorial",
      "Sistem Visual & Manajemen Media Sosial",
      "Reels, Shorts & Konten Motion Siap Tayang",
      "Copywriting & Pesan Kreatif Merek",
      "Dokumentasi Industri & Operasional Perusahaan",
    ],
  },
  "04": {
    title: "Acara, Pameran & Desain Ruang",
    summary:
      "Kami merancang dan mengeksekusi pengalaman merek fisik yang berkesan—memadukan manajemen acara menyeluruh, desain & fabrikasi booth pameran kustom, interior ruang, serta signage arsitektural.",
    deliverables: [
      "Konsep Acara, Arahan Kreatif & Manajemen Proyek",
      "Desain & Fabrikasi Booth Pameran Kustom",
      "Visualisasi 3D & Rendering Arsitektural",
      "Desain Panggung, Backdrop & Tata Ruang Venue",
      "Desain Interior, Lounge & Area Aktivasi Merek",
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
  const defaults = DEMO_SITE_SETTINGS.homepage!;
  const pickId = (val: string | undefined, defVal: string | undefined, idFallback: string) => {
    const clean = (val ?? "").trim();
    if (!clean || clean === (defVal ?? "").trim() || clean.startsWith("[Placeholder")) {
      return idFallback;
    }
    return clean;
  };

  return {
    ...raw,
    heroEyebrow: pickId(raw.heroEyebrow, defaults.heroEyebrow, idDict.hero.eyebrow),
    heroHeadlineLine1: pickId(raw.heroHeadlineLine1, defaults.heroHeadlineLine1, idDict.hero.headlineLines[0]),
    heroHeadlineLine2: pickId(raw.heroHeadlineLine2, defaults.heroHeadlineLine2, idDict.hero.headlineLines[1]),
    heroSubheadline: pickId(raw.heroSubheadline, defaults.heroSubheadline, idDict.hero.subheadline),
    studioHeadlineLine1: pickId(raw.studioHeadlineLine1, defaults.studioHeadlineLine1, idDict.studioIntro.headlineLines[0]),
    studioHeadlineLine2: pickId(raw.studioHeadlineLine2, defaults.studioHeadlineLine2, idDict.studioIntro.headlineLines[1]),
    studioLead: pickId(raw.studioLead, defaults.studioLead, idDict.studioIntro.lead),
    studioBody: pickId(raw.studioBody, defaults.studioBody, idDict.studioIntro.body),
    studioPhilosophyHeading: pickId(
      raw.studioPhilosophyHeading,
      defaults.studioPhilosophyHeading,
      "Ketika ketajaman strategi bertemu arahan seni yang ekspresif."
    ),
    studioPrinciples: idDict.studioIntro.principles,
    servicesHeadline: pickId(raw.servicesHeadline, defaults.servicesHeadline, idDict.disciplines.headline),
    servicesDescription: pickId(raw.servicesDescription, defaults.servicesDescription, idDict.disciplines.description),
    processHeadline: pickId(raw.processHeadline, defaults.processHeadline, idDict.process.headlineLines.join(" ")),
    processDescription: pickId(raw.processDescription, defaults.processDescription, idDict.process.description),
    processSteps: idDict.process.steps,
    showreelHeadline: pickId(raw.showreelHeadline, defaults.showreelHeadline, "Karya Gerak & Produksi Film Pilihan."),
    showreelDescription: pickId(
      raw.showreelDescription,
      defaults.showreelDescription,
      "Cuplikan produksi film korporasi, aktivasi brand, dan pengalaman visual yang digarap oleh PT Warna Timur Kreasindo."
    ),
    contactHeadline: pickId(raw.contactHeadline, defaults.contactHeadline, "Punya Proyek atau Ide? Mari Wujudkan Bersama."),
    footerDescription: pickId(raw.footerDescription, defaults.footerDescription, idDict.footer.description),
    ctaHeadlineTop: pickId(raw.ctaHeadlineTop, defaults.ctaHeadlineTop, idDict.contactCta.headlineTop),
    ctaHeadlineHighlight: pickId(raw.ctaHeadlineHighlight, defaults.ctaHeadlineHighlight, idDict.contactCta.headlineHighlight),
    ctaSubcopy: pickId(raw.ctaSubcopy, defaults.ctaSubcopy, idDict.contactCta.subcopy),
  };
}
