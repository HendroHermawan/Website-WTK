"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Save,
  Upload,
  Plus,
  Trash2,
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  X,
  Film,
  GripVertical,
  SlidersHorizontal,
} from "lucide-react";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/data/projects";
import { DEFAULT_TEAM_MEMBERS } from "@/data/team";
import { DEFAULT_HOMEPAGE_CONTENT } from "@/lib/cms/demo-data";
import { parseImageFrame } from "@/lib/media/image-frame";
import { ImageFocalEditorModal } from "@/components/admin/ImageFocalEditorModal";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
  CmsHomepageContent,
  CmsHeroMediaItem,
  CmsTeamMember,
  PublishStatus,
} from "@/lib/cms/types";

interface SimpleAdminEditorProps {
  mode: "local" | "supabase";
  initialProjects: CmsProject[];
  initialServices: CmsService[];
  initialJournal: CmsJournalArticle[];
  initialSettings: CmsSiteSettings;
}

const CATEGORIES = PROJECT_CATEGORIES.filter(
  (c): c is ProjectCategory => c !== "All"
);

function moveItem<T>(list: readonly T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length || from === to) return [...list];
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function ImageSizeNote({
  recommended,
  actual,
}: {
  recommended: string;
  actual?: { w: number; h: number } | null;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-bg/80 px-3 py-2 text-[11px] leading-snug text-ink-secondary">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          Ukuran Ideal
        </span>
        <span className="font-mono font-semibold text-ink">{recommended}</span>
      </div>
      {actual ? (
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1 border-t border-border/50 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Foto Saat Ini
          </span>
          <span className="font-mono text-[11px] text-ink">
            {actual.w} × {actual.h} px
          </span>
        </div>
      ) : null}
    </div>
  );
}

function AdminPhotoBox({
  src,
  alt,
  aspectClass,
  bgClass = "bg-surface",
  sizes = "(max-width: 768px) 100vw, 320px",
  recommended,
  onEditFrame,
}: {
  src: string;
  alt: string;
  aspectClass: string;
  bgClass?: string;
  sizes?: string;
  recommended: string;
  onEditFrame?: () => void;
}) {
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const parsed = parseImageFrame(src);

  return (
    <div className="space-y-2">
      <div
        className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl ${bgClass}`}
      >
        <Image
          src={parsed.src}
          alt={alt}
          fill
          unoptimized={
            parsed.src.startsWith("/api/uploads/") ||
            parsed.src.includes(".supabase.co/storage/")
          }
          sizes={sizes}
          style={parsed.style}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth && img.naturalHeight) {
              setDims({ w: img.naturalWidth, h: img.naturalHeight });
            }
          }}
          className="object-cover"
        />
        {dims ? (
          <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-ink/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-bg backdrop-blur-sm">
            {dims.w} × {dims.h} px
          </span>
        ) : null}
        {parsed.hasCustomFrame ? (
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-[#111110]/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#D9FF45] backdrop-blur-sm">
            {Math.round(parsed.frame.zoom * 100)}%
          </span>
        ) : null}
        {onEditFrame ? (
          <button
            type="button"
            onClick={onEditFrame}
            title="Perbesar, perkecil & geser posisi foto"
            className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#111110]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#D9FF45] backdrop-blur-sm transition-colors hover:bg-[#D9FF45] hover:text-[#111110]"
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>Zoom &amp; Geser</span>
          </button>
        ) : null}
      </div>
      <ImageSizeNote recommended={recommended} actual={dims} />
    </div>
  );
}

export function SimpleAdminEditor({
  mode,
  initialProjects,
  initialServices,
  initialSettings,
}: SimpleAdminEditorProps) {
  const [focalEditor, setFocalEditor] = useState<{
    imageUrl: string;
    title: string;
    aspectClass: string;
    onSave: (nextUrl: string) => void;
  } | null>(null);

  const [settings, setSettings] = useState<CmsSiteSettings>({
    ...initialSettings,
    homepage: {
      ...DEFAULT_HOMEPAGE_CONTENT,
      ...(initialSettings.homepage ?? {}),
    },
  });
  const homepage = settings.homepage ?? DEFAULT_HOMEPAGE_CONTENT;

  const updateHomepageField = <K extends keyof CmsHomepageContent>(
    field: K,
    value: CmsHomepageContent[K]
  ) => {
    setSettings((prev) => ({
      ...prev,
      homepage: {
        ...DEFAULT_HOMEPAGE_CONTENT,
        ...(prev.homepage ?? {}),
        [field]: value,
      },
    }));
  };

  const handleHomepagePhotoChange = async (
    field:
      | "heroImageUrl"
      | "studioImageUrl"
      | "studioPageImageUrl"
      | "founderImageUrl"
      | "ctaImageUrl",
    label: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyId(`hp-${field}`);
    try {
      const newUrl = await uploadImageFile(file, label);
      if (!newUrl) return;
      const nextSettings: CmsSiteSettings = {
        ...settings,
        homepage: {
          ...homepage,
          [field]: newUrl,
        },
      };
      setSettings(nextSettings);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      });
      if (res.ok) {
        notify(`Foto ${label} berhasil diganti & tersimpan!`);
      } else {
        const json = await res.json().catch(() => ({}));
        notify(json.error || "Foto terunggah, tetapi gagal menyimpan perubahan.");
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const clientLogos =
    homepage.clients && homepage.clients.length > 0
      ? homepage.clients
      : DEFAULT_HOMEPAGE_CONTENT.clients ?? [];

  const handleAddClientLogos = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusyId("hp-clients");
    try {
      const nextClients = [...clientLogos];
      for (const file of files) {
        const cleanName = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]+/g, " ")
          .trim();
        const url = await uploadImageFile(file, cleanName || "Client Logo");
        if (url) {
          nextClients.push({
            name: cleanName || "Klien WTK",
            logo: url,
          });
        }
      }
      const nextSettings: CmsSiteSettings = {
        ...settings,
        homepage: {
          ...homepage,
          clients: nextClients,
        },
      };
      setSettings(nextSettings);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      });
      if (res.ok) {
        notify(`${files.length} logo klien berhasil ditambahkan & tersimpan!`);
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const handleRemoveClientLogo = async (index: number) => {
    const nextClients = clientLogos.filter((_, i) => i !== index);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        clients: nextClients,
      },
    };
    setSettings(nextSettings);
    await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    notify("Logo klien dihapus.");
  };

  const handleRenameClientLogo = (index: number, newName: string) => {
    const nextClients = clientLogos.map((c, i) =>
      i === index ? { ...c, name: newName } : c
    );
    updateHomepageField("clients", nextClients);
  };

  const handleScaleClientLogo = (
    index: number,
    rawScale: number,
    persistNow = false
  ) => {
    const clamped = Math.round(Math.max(0.5, Math.min(2.2, rawScale)) * 100) / 100;
    const nextClients = clientLogos.map((c, i) =>
      i === index
        ? { ...c, scale: Math.abs(clamped - 1) < 0.005 ? undefined : clamped }
        : c
    );
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: { ...homepage, clients: nextClients },
    };
    setSettings(nextSettings);
    if (persistNow) {
      void fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      }).then((res) => {
        if (res.ok) notify(`Ukuran logo disimpan (${Math.round(clamped * 100)}%).`);
      });
    }
  };

  const [draggedClientIdx, setDraggedClientIdx] = useState<number | null>(null);
  const [dragOverClientIdx, setDragOverClientIdx] = useState<number | null>(null);

  const handleDropClientLogo = async (targetIdx: number) => {
    if (draggedClientIdx === null || draggedClientIdx === targetIdx) {
      setDraggedClientIdx(null);
      setDragOverClientIdx(null);
      return;
    }
    const nextClients = [...clientLogos];
    const [moved] = nextClients.splice(draggedClientIdx, 1);
    nextClients.splice(targetIdx, 0, moved);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        clients: nextClients,
      },
    };
    setSettings(nextSettings);
    setDraggedClientIdx(null);
    setDragOverClientIdx(null);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    if (res.ok) {
      notify("Urutan logo klien diperbarui & tersimpan!");
    }
  };

  const handleMoveClientLogo = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= clientLogos.length) return;
    const nextClients = moveItem(clientLogos, index, target);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: { ...homepage, clients: nextClients },
    };
    setSettings(nextSettings);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    if (res.ok) notify("Urutan logo klien diperbarui & tersimpan!");
  };
  const heroMediaList: CmsHeroMediaItem[] =
    homepage.heroMedia && homepage.heroMedia.length > 0
      ? homepage.heroMedia
      : [
          {
            url: homepage.heroImageUrl || DEFAULT_HOMEPAGE_CONTENT.heroImageUrl,
            type: /\.(mp4|webm|mov)(\?|$)/i.test(homepage.heroImageUrl || "")
              ? "video"
              : "image",
            alt: "Hero WTK",
          },
        ];

  const handleAddHeroMedia = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusyId("hp-heroMedia");
    try {
      const nextMedia: CmsHeroMediaItem[] = [...heroMediaList];
      for (const file of files) {
        const isVideo =
          file.type.startsWith("video/") ||
          /\.(mp4|webm|mov)$/i.test(file.name);
        const url = await uploadImageFile(file, file.name);
        if (url) {
          nextMedia.push({
            url,
            type: isVideo ? "video" : "image",
            alt: file.name.replace(/\.[^/.]+$/, ""),
          });
        }
      }
      const nextSettings: CmsSiteSettings = {
        ...settings,
        homepage: {
          ...homepage,
          heroImageUrl: nextMedia[0]?.url || homepage.heroImageUrl,
          heroMedia: nextMedia,
        },
      };
      setSettings(nextSettings);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      });
      if (res.ok) {
        notify(`${files.length} media Hero berhasil ditambahkan & tersimpan!`);
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const handleRemoveHeroMedia = async (index: number) => {
    if (heroMediaList.length <= 1) {
      notify("Minimal harus ada 1 foto atau video utama di Hero.");
      return;
    }
    const nextMedia = heroMediaList.filter((_, i) => i !== index);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        heroImageUrl: nextMedia[0]?.url || DEFAULT_HOMEPAGE_CONTENT.heroImageUrl,
        heroMedia: nextMedia,
      },
    };
    setSettings(nextSettings);
    await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    notify("Media Hero dihapus.");
  };

  const handleMoveHeroMedia = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= heroMediaList.length) return;
    const nextMedia = moveItem(heroMediaList, index, target);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        heroImageUrl: nextMedia[0]?.url || DEFAULT_HOMEPAGE_CONTENT.heroImageUrl,
        heroMedia: nextMedia,
      },
    };
    setSettings(nextSettings);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    if (res.ok) notify("Urutan slide Hero diperbarui & tersimpan!");
  };

  const [projects, setProjects] = useState<CmsProject[]>(initialProjects);
  const [services, setServices] = useState<CmsService[]>(initialServices);
  const [ytDrafts, setYtDrafts] = useState<Record<string, string>>({});
  const [showreelDraft, setShowreelDraft] = useState({
    title: "",
    client: "",
    url: "",
  });

  const showreelVideos = homepage.showreelVideos ?? [];

  const handleAddShowreelVideo = async () => {
    const url = showreelDraft.url.trim();
    const title = showreelDraft.title.trim() || "WTK Showreel Video";
    const client = showreelDraft.client.trim();
    if (!url) {
      notify("Tempelkan link YouTube Showreel terlebih dahulu.");
      return;
    }
    const nextVideos = [...showreelVideos, { title, client, url }];
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        showreelVideos: nextVideos,
      },
    };
    setBusyId("showreel-add");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      });
      if (!res.ok) {
        notify("Gagal menyimpan video Showreel.");
        return;
      }
      setSettings(nextSettings);
      setShowreelDraft({ title: "", client: "", url: "" });
      notify("Video Showreel berhasil ditambahkan & tersimpan!");
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveShowreelVideo = async (index: number) => {
    const nextVideos = showreelVideos.filter((_, i) => i !== index);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: {
        ...homepage,
        showreelVideos: nextVideos,
      },
    };
    setBusyId("showreel-del");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: nextSettings }),
      });
      if (res.ok) {
        setSettings(nextSettings);
        notify("Video Showreel dihapus.");
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveShowreelVideo = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= showreelVideos.length) return;
    const nextVideos = moveItem(showreelVideos, index, target);
    const nextSettings: CmsSiteSettings = {
      ...settings,
      homepage: { ...homepage, showreelVideos: nextVideos },
    };
    setSettings(nextSettings);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", payload: nextSettings }),
    });
    if (res.ok) notify("Urutan video Showreel diperbarui & tersimpan!");
  };

  const handleAddProjectVideo = async (project: CmsProject) => {
    const raw = (ytDrafts[project.id] ?? "").trim();
    if (!raw) {
      notify("Tempelkan link YouTube terlebih dahulu.");
      return;
    }
    const nextUrls = [...(project.videoUrls ?? []), raw];
    const updated: CmsProject = { ...project, videoUrls: nextUrls };
    setBusyId(`yt-${project.id}`);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: updated }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Gagal menyimpan link YouTube.");
        return;
      }
      updateProjectField(project.id, "videoUrls", nextUrls);
      setYtDrafts((prev) => ({ ...prev, [project.id]: "" }));
      notify("Link YouTube berhasil ditambahkan & tersimpan!");
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveProjectVideo = async (project: CmsProject, index: number) => {
    const nextUrls = (project.videoUrls ?? []).filter((_, i) => i !== index);
    const updated: CmsProject = { ...project, videoUrls: nextUrls };
    setBusyId(`yt-${project.id}`);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: updated }),
      });
      if (res.ok) {
        updateProjectField(project.id, "videoUrls", nextUrls);
        notify("Link YouTube dihapus.");
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveProjectVideo = async (
    project: CmsProject,
    index: number,
    dir: -1 | 1
  ) => {
    const urls = project.videoUrls ?? [];
    const target = index + dir;
    if (target < 0 || target >= urls.length) return;
    const nextUrls = moveItem(urls, index, target);
    const updated: CmsProject = { ...project, videoUrls: nextUrls };
    updateProjectField(project.id, "videoUrls", nextUrls);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "project", payload: updated }),
    });
    if (res.ok) notify("Urutan video YouTube diperbarui & tersimpan!");
  };

  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Direct 1-click image upload helper (no Copy/Paste URL needed!)
  const uploadImageFile = async (
    file: File,
    altText: string
  ): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("altText", altText);

    const res = await fetch("/api/admin/media", {
      method: "POST",
      body: formData,
    });
    const json = await res.json();
    if (!res.ok) {
      notify(json.error || "Gagal mengunggah gambar (maksimal 5MB, JPG/PNG/WebP).");
      return null;
    }
    return json.data?.public_url || null;
  };

  // --- SAVE CONTACT & STUDIO INFO ---
  const handleSaveSettings = async () => {
    setBusyId("settings");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: settings }),
      });
      if (!res.ok) {
        notify("Gagal menyimpan informasi kontak. Periksa kembali isian.");
        return;
      }
      notify("Informasi kontak & studio berhasil disimpan!");
    } finally {
      setBusyId(null);
    }
  };

  // --- PROJECT HANDLERS ---
  const updateProjectField = <K extends keyof CmsProject>(
    id: string,
    field: K,
    value: CmsProject[K]
  ) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const handleProjectPhotoChange = async (
    project: CmsProject,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyId(`img-${project.id}`);
    try {
      const newUrl = await uploadImageFile(file, project.title || file.name);
      if (!newUrl) return;
      const updated: CmsProject = { ...project, coverImageUrl: newUrl };
      updateProjectField(project.id, "coverImageUrl", newUrl);
      // Auto-save project immediately after photo swap!
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: updated }),
      });
      if (res.ok) {
        notify("Foto proyek langsung diganti dan tersimpan!");
      } else {
        const json = await res.json().catch(() => ({}));
        notify(json.error || "Foto terunggah, tetapi gagal menyimpan perubahan proyek.");
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const handleSaveProject = async (project: CmsProject) => {
    setBusyId(project.id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: project }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Gagal menyimpan proyek. Pastikan judul, klien, & ringkasan terisi.");
        return;
      }
      if (json.data?.id) {
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? { ...project, id: json.data.id } : p))
        );
      }
      notify(`Proyek "${project.title}" berhasil disimpan!`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddProject = () => {
    const nextNum = projects.length + 1;
    const stamp = String(new Date().getTime());
    const blank: CmsProject = {
      id: `wtk-proj-${stamp}`,
      slug: `proyek-wtk-${nextNum}-${stamp.slice(-4)}`,
      indexCode: String(nextNum).padStart(2, "0"),
      sortOrder: nextNum,
      title: "Judul Proyek Baru",
      clientName: "Nama Klien",
      sector: "Korporasi",
      category: "Branding & Identity",
      year: "2026",
      summary: "Tulis ringkasan singkat mengenai proyek ini di sini.",
      overview: "",
      backgroundChallenge: [],
      creativeStrategy: { headline: "", points: [] },
      visualExploration: { summary: "", pillars: [], images: [] },
      finalOutcome: { summary: "", highlights: [] },
      deliverables: ["Brand Identity"],
      coverImageUrl: "/images/wtk/portfolio/bni-backdrop.jpg",
      coverAlt: "Foto proyek WTK",
      aspect: "16/10",
      gallery: [],
      featured: true,
      isDemo: false,
      seoTitle: "",
      seoDescription: "",
      seoOgImage: "",
      status: "published",
    };
    setProjects((prev) => [blank, ...prev]);
    notify("Kartu proyek baru ditambahkan — silakan ganti foto & teks, lalu klik Simpan.");
  };

  const handleDeleteProject = async (project: CmsProject) => {
    setBusyId(`del-${project.id}`);
    try {
      await fetch("/api/admin/content", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", id: project.id }),
      });
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      notify(`Proyek "${project.title}" dihapus.`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddProjectGalleryPhotos = async (
    project: CmsProject,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusyId(`gal-${project.id}`);
    try {
      const addedFrames = [...project.gallery];
      for (const file of files) {
        const url = await uploadImageFile(file, project.title || file.name);
        if (url) {
          addedFrames.push({
            src: url,
            alt: project.title,
            caption: `${project.title} — Foto ${addedFrames.length + 1}`,
            layout: "half",
          });
        }
      }
      const updated = { ...project, gallery: addedFrames };
      updateProjectField(project.id, "gallery", addedFrames);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: updated }),
      });
      if (res.ok) {
        notify(`${files.length} foto galeri proyek berhasil ditambahkan!`);
      } else {
        const json = await res.json().catch(() => ({}));
        notify(json.error || "Foto terunggah, tetapi gagal menyimpan galeri proyek.");
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const handleRemoveProjectGalleryPhoto = async (
    project: CmsProject,
    index: number
  ) => {
    const nextGallery = project.gallery.filter((_, i) => i !== index);
    const updated = { ...project, gallery: nextGallery };
    updateProjectField(project.id, "gallery", nextGallery);
    await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "project", payload: updated }),
    });
    notify("Foto galeri dihapus.");
  };

  const handleMoveProject = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= projects.length) return;
    const reordered = moveItem(projects, index, target).map((p, i) => ({
      ...p,
      sortOrder: i + 1,
      indexCode: String(i + 1).padStart(2, "0"),
    }));
    setProjects(reordered);
    setBusyId(`move-proj-${reordered[target].id}`);
    try {
      await Promise.all([
        fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entity: "project", payload: reordered[index] }),
        }),
        fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entity: "project", payload: reordered[target] }),
        }),
      ]);
      notify("Urutan proyek diperbarui & tersimpan!");
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveProjectGalleryPhoto = async (
    project: CmsProject,
    index: number,
    dir: -1 | 1
  ) => {
    const target = index + dir;
    if (target < 0 || target >= project.gallery.length) return;
    const nextGallery = moveItem(project.gallery, index, target);
    const updated = { ...project, gallery: nextGallery };
    updateProjectField(project.id, "gallery", nextGallery);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "project", payload: updated }),
    });
    if (res.ok) notify("Urutan foto galeri diperbarui & tersimpan!");
  };

  const handleMoveService = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= services.length) return;
    const reordered = moveItem(services, index, target).map((s, i) => ({
      ...s,
      sortOrder: i + 1,
      indexCode: String(i + 1).padStart(2, "0"),
    }));
    setServices(reordered);
    setBusyId(`move-svc-${reordered[target].id}`);
    try {
      await Promise.all([
        fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entity: "service", payload: reordered[index] }),
        }),
        fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entity: "service", payload: reordered[target] }),
        }),
      ]);
      notify("Urutan layanan diperbarui & tersimpan!");
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveServicePhoto = async (
    service: CmsService,
    photoIndex: number,
    dir: -1 | 1
  ) => {
    const imgs = service.images ?? [];
    const target = photoIndex + dir;
    if (target < 0 || target >= imgs.length) return;
    const nextImages = moveItem(imgs, photoIndex, target);
    const updated: CmsService = { ...service, images: nextImages };
    setServices((prev) =>
      prev.map((s) => (s.id === service.id ? updated : s))
    );
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "service", payload: updated }),
    });
    if (res.ok) notify("Urutan foto layanan diperbarui & tersimpan!");
  };

  // --- SERVICE HANDLERS ---
  const handleSaveService = async (service: CmsService) => {
    setBusyId(service.id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "service", payload: service }),
      });
      if (!res.ok) {
        notify("Gagal menyimpan layanan.");
        return;
      }
      notify(`Layanan "${service.title}" berhasil disimpan!`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddServicePhotos = async (
    service: CmsService,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusyId(`svc-img-${service.id}`);
    try {
      const currentImages = [...(service.images ?? [])];
      for (const file of files) {
        const url = await uploadImageFile(file, service.title || file.name);
        if (url) currentImages.push(url);
      }
      const updated: CmsService = { ...service, images: currentImages };
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? updated : s))
      );
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "service", payload: updated }),
      });
      if (res.ok) {
        notify(`${files.length} foto ditambahkan ke layanan "${service.title}"!`);
      } else {
        const json = await res.json().catch(() => ({}));
        notify(json.error || "Foto terunggah, tetapi gagal menyimpan layanan.");
      }
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  };

  const handleRemoveServicePhoto = async (
    service: CmsService,
    photoIndex: number
  ) => {
    const nextImages = (service.images ?? []).filter((_, i) => i !== photoIndex);
    const updated: CmsService = { ...service, images: nextImages };
    setServices((prev) =>
      prev.map((s) => (s.id === service.id ? updated : s))
    );
    await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "service", payload: updated }),
    });
    notify("Foto layanan dihapus.");
  };

  const handleBackup = async () => {
    const res = await fetch("/api/admin/backup");
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wtk-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify("Backup data berhasil diunduh.");
  };

  return (
    <div className="min-h-screen bg-bg pb-24 text-ink">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/wtk/logo/wtk-logo-fc.png"
              alt="WTK"
              width={110}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <span className="hidden h-4 w-px bg-border sm:inline-block" />
            <span className="hidden text-sm font-medium text-ink sm:inline">
              Editor Konten (1 Halaman)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">
              <Check className="h-3 w-3" />
              <span>{mode === "supabase" ? "Cloud Aktif" : "Simpan Otomatis"}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBackup}
              className="hidden items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink hover:border-ink sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Backup</span>
            </button>
            <Link
              href="/id"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-bg hover:bg-ink/90"
            >
              <span>Lihat Website</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </Link>
          </div>
        </div>
      </header>

      {/* Floating Success Toast */}
      {toast ? (
        <div className="fixed bottom-6 right-6 z-50 rounded-full border border-ink bg-ink px-5 py-3 text-xs font-medium text-accent shadow-xl">
          {toast}
        </div>
      ) : null}

      <main className="mx-auto max-w-6xl space-y-14 px-4 pt-10 sm:px-6">
        {/* Quick Guide Banner */}
        <div className="rounded-[24px] border border-border bg-surface-elevated p-5 sm:p-6">
          <p className="text-sm font-semibold text-ink">
            Cara Edit Super Mudah (Semua di Halaman Ini):
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            1. Klik <strong>Ganti Foto</strong> langsung di bawah gambar mana saja untuk mengunggah foto baru dari komputer Anda.{" "}
            2. Ubah teks langsung di kotaknya, lalu klik <strong>Simpan</strong>.{" "}
            {mode === "supabase" ? (
              <>
                3. Semua perubahan langsung tersimpan permanen di <strong>Supabase Cloud</strong> dan tayang otomatis di <strong>warnatimur.com</strong>.
              </>
            ) : (
              <>
                3. Setelah selesai, klik ganda{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
                  PUBLISH-TO-ONLINE.bat
                </code>{" "}
                untuk menayangkan ke <strong>warnatimur.com</strong>.
              </>
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            <a href="#bagian-homepage" className="rounded-full bg-accent px-3.5 py-1.5 font-semibold text-ink hover:bg-accent/85">
              0. Halaman Utama (Hero &amp; Studio)
            </a>
            <a href="#bagian-kontak" className="rounded-full bg-surface px-3.5 py-1.5 hover:bg-accent">
              1. Kontak &amp; Studio
            </a>
            <a href="#bagian-portofolio" className="rounded-full bg-surface px-3.5 py-1.5 hover:bg-accent">
              2. Portofolio ({projects.length})
            </a>
            <a href="#bagian-layanan" className="rounded-full bg-surface px-3.5 py-1.5 hover:bg-accent">
              3. Layanan ({services.length})
            </a>
            <a href="#bagian-showreel" className="rounded-full bg-surface px-3.5 py-1.5 hover:bg-accent">
              4. Showreel ({showreelVideos.length})
            </a>
            <a href="#bagian-proses" className="rounded-full bg-surface px-3.5 py-1.5 hover:bg-accent">
              5. Proses Kerja (4 Tahap)
            </a>
          </div>
        </div>

        {/* ============================================================
            BAGIAN 0 — EDITOR HALAMAN UTAMA (HERO, STUDIO INTRO, BANNER CTA)
        ============================================================ */}
        <section id="bagian-homepage" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">00 / HALAMAN UTAMA (HOMEPAGE)</p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Edit Hero, Perkenalan Studio &amp; Banner CTA
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={busyId === "settings"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-bg hover:bg-ink/90 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5 text-accent" />
              <span>
                {busyId === "settings" ? "Menyimpan..." : "Simpan Halaman Utama"}
              </span>
            </button>
          </div>

          <div className="space-y-6">
            {/* Card A — Hero Section */}
            <div className="grid grid-cols-1 gap-6 rounded-[26px] border border-border bg-surface-elevated p-5 md:grid-cols-12 md:p-6">
              <div className="space-y-3 md:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-meta text-ink-muted">
                    FOTO &amp; VIDEO HERO FULL-SCREEN ({heroMediaList.length})
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {heroMediaList.map((item, idx) => (
                    <div
                      key={`${item.url}-${idx}`}
                      className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-dark-bg"
                    >
                      {item.type === "video" ? (
                        <video
                          src={item.url}
                          muted
                          loop
                          autoPlay
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={parseImageFrame(item.url).src}
                          alt={item.alt || `Hero ${idx + 1}`}
                          style={parseImageFrame(item.url).style}
                          className="h-full w-full object-cover"
                        />
                      )}
                      {item.type !== "video" ? (
                        <button
                          type="button"
                          onClick={() =>
                            setFocalEditor({
                              imageUrl: item.url,
                              title: `Hero Slide ${idx + 1}`,
                              aspectClass: "aspect-[16/9]",
                              onSave: (nextUrl) => {
                                const nextMedia = heroMediaList.map((m, i) =>
                                  i === idx ? { ...m, url: nextUrl } : m
                                );
                                updateHomepageField("heroMedia", nextMedia);
                                if (idx === 0) {
                                  updateHomepageField("heroImageUrl", nextUrl);
                                }
                              },
                            })
                          }
                          title="Zoom & Geser Slide Hero"
                          className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-[#111110]/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#D9FF45] hover:bg-[#D9FF45] hover:text-[#111110]"
                        >
                          <SlidersHorizontal className="h-2.5 w-2.5" />
                          <span>Zoom</span>
                        </button>
                      ) : null}
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-[#111110]/85 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#D9FF45]">
                        {item.type === "video" ? (
                          <>
                            <Film className="h-2.5 w-2.5" />
                            <span>Video</span>
                          </>
                        ) : (
                          <span>Slide {idx + 1}</span>
                        )}
                      </span>
                      {heroMediaList.length > 1 ? (
                        <div className="absolute right-1.5 top-1.5 flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveHeroMedia(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Geser slide hero ke kiri"
                            title="Geser ke kiri"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111110]/85 text-white hover:bg-[#D9FF45] hover:text-[#111110] disabled:opacity-35"
                          >
                            <ArrowLeft className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveHeroMedia(idx, 1)}
                            disabled={idx === heroMediaList.length - 1}
                            aria-label="Geser slide hero ke kanan"
                            title="Geser ke kanan"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111110]/85 text-white hover:bg-[#D9FF45] hover:text-[#111110] disabled:opacity-35"
                          >
                            <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveHeroMedia(idx)}
                            aria-label="Hapus media hero"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111110]/85 text-white hover:bg-red-600"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-border/70 bg-bg/80 px-3 py-2 text-[11px] leading-snug text-ink-secondary">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Ukuran Ideal
                    </span>
                    <span className="font-mono font-semibold text-ink">
                      1920 × 1080 px (16:9 Full-Screen)
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-ink-muted">
                    Foto (JPG/PNG/WebP maks. 5 MB) • Video/Motion (MP4/WebM maks. 60 detik / 100 MB)
                  </p>
                </div>

                <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-ink hover:bg-accent/90">
                  <Plus className="h-3.5 w-3.5" />
                  <span>
                    {busyId === "hp-heroMedia"
                      ? "Mengunggah Media..."
                      : "Tambah Foto / Video Hero (Bisa Banyak)"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime"
                    onChange={handleAddHeroMedia}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-4 md:col-span-7">
                <div>
                  <label className="text-meta block text-ink-muted">Label Atas Hero</label>
                  <input
                    type="text"
                    value={homepage.heroEyebrow}
                    onChange={(e) => updateHomepageField("heroEyebrow", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-xs font-mono"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Besar Baris 1 (EN)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadlineLine1}
                      onChange={(e) => updateHomepageField("heroHeadlineLine1", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Besar Baris 2 (EN)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadlineLine2}
                      onChange={(e) => updateHomepageField("heroHeadlineLine2", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">Subjudul / Deskripsi Hero (EN)</label>
                  <textarea
                    rows={2}
                    value={homepage.heroSubheadline}
                    onChange={(e) => updateHomepageField("heroSubheadline", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-3 sm:grid-cols-2">
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Besar Baris 1 (ID)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadlineLine1Id ?? "MENGUBAH GAGASAN KREATIF"}
                      onChange={(e) => updateHomepageField("heroHeadlineLine1Id", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Besar Baris 2 (ID)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadlineLine2Id ?? "MENJADI DAMPAK NYATA."}
                      onChange={(e) => updateHomepageField("heroHeadlineLine2Id", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">Subjudul / Deskripsi Hero (ID)</label>
                  <textarea
                    rows={2}
                    value={
                      homepage.heroSubheadlineId ??
                      "Kami bermitra dengan brand, korporasi, dan organisasi untuk mengubah visi strategis menjadi cerita, identitas, dan pengalaman nyata yang berdampak."
                    }
                    onChange={(e) => updateHomepageField("heroSubheadlineId", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Card B — Studio Introduction */}
            <div className="grid grid-cols-1 gap-6 rounded-[26px] border border-border bg-surface-elevated p-5 md:grid-cols-12 md:p-6">
              <div className="space-y-3 md:col-span-4">
                <p className="text-meta text-ink-muted">FOTO LATAR FILOSOFI (MONOKROM PANTAI)</p>
                <AdminPhotoBox
                  src={homepage.studioImageUrl}
                  alt="Latar Filosofi WTK"
                  aspectClass="aspect-[16/9]"
                  sizes="320px"
                  recommended="1600 × 900 px (16:9 Landscape)"
                  onEditFrame={() =>
                    setFocalEditor({
                      imageUrl: homepage.studioImageUrl,
                      title: "Foto Latar Filosofi",
                      aspectClass: "aspect-[16/9]",
                      onSave: (nextUrl) =>
                        updateHomepageField("studioImageUrl", nextUrl),
                    })
                  }
                />
                <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-accent">
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {busyId === "hp-studioImageUrl" ? "Mengunggah..." : "Ganti Foto Latar Filosofi"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(e) => handleHomepagePhotoChange("studioImageUrl", "Studio", e)}
                    className="hidden"
                  />
                </label>

                <div className="border-t border-border/70 pt-3">
                  <p className="text-meta mb-2 text-ink-muted">
                    FOTO BANNER HALAMAN /STUDIO
                  </p>
                  <AdminPhotoBox
                    src={homepage.studioPageImageUrl || "/images/studio-about.jpg"}
                    alt="Banner Halaman Studio WTK"
                    aspectClass="aspect-[21/9]"
                    sizes="320px"
                    recommended="1920 × 820 px (21:9 Wide)"
                    onEditFrame={() =>
                      setFocalEditor({
                        imageUrl:
                          homepage.studioPageImageUrl || "/images/studio-about.jpg",
                        title: "Foto Banner Halaman /studio",
                        aspectClass: "aspect-[16/9]",
                        onSave: (nextUrl) =>
                          updateHomepageField("studioPageImageUrl", nextUrl),
                      })
                    }
                  />
                  <label className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-accent">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {busyId === "hp-studioPageImageUrl"
                        ? "Mengunggah..."
                        : "Ganti Foto Halaman Studio"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={(e) =>
                        handleHomepagePhotoChange(
                          "studioPageImageUrl",
                          "Halaman Studio",
                          e
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-4 md:col-span-8">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Studio Baris 1</label>
                    <input
                      type="text"
                      value={homepage.studioHeadlineLine1}
                      onChange={(e) => updateHomepageField("studioHeadlineLine1", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Studio Baris 2</label>
                    <input
                      type="text"
                      value={homepage.studioHeadlineLine2}
                      onChange={(e) => updateHomepageField("studioHeadlineLine2", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">
                    Judul Filosofi (Halaman /studio)
                  </label>
                  <input
                    type="text"
                    value={
                      homepage.studioPhilosophyHeading ??
                      "Where strategic clarity meets expressive art direction."
                    }
                    onChange={(e) =>
                      updateHomepageField("studioPhilosophyHeading", e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">Paragraf Utama Studio</label>
                  <textarea
                    rows={2}
                    value={homepage.studioLead}
                    onChange={(e) => updateHomepageField("studioLead", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">Paragraf Pendukung Studio</label>
                  <textarea
                    rows={2}
                    value={homepage.studioBody}
                    onChange={(e) => updateHomepageField("studioBody", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                  />
                </div>
                <div className="border-t border-border/70 pt-3">
                  <label className="text-meta block text-ink-muted">
                    3 Pilar Filosofi Studio (Homepage &amp; Halaman /studio)
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      homepage.studioPrinciples ?? [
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
                          value: "Long-term brand equity & impact",
                        },
                      ]
                    ).map((pillar, pIdx, allPillars) => (
                      <div
                        key={pIdx}
                        className="space-y-1.5 rounded-xl border border-border bg-bg p-2.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] text-ink-muted">
                            #{pIdx + 1}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={pIdx === 0}
                              onClick={() =>
                                updateHomepageField(
                                  "studioPrinciples",
                                  moveItem(allPillars, pIdx, pIdx - 1)
                                )
                              }
                              aria-label="Geser prinsip ke kiri"
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                            >
                              <ArrowLeft className="h-2.5 w-2.5" />
                            </button>
                            <button
                              type="button"
                              disabled={pIdx === allPillars.length - 1}
                              onClick={() =>
                                updateHomepageField(
                                  "studioPrinciples",
                                  moveItem(allPillars, pIdx, pIdx + 1)
                                )
                              }
                              aria-label="Geser prinsip ke kanan"
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                            >
                              <ArrowRight className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        </div>
                        <input
                          type="text"
                          value={pillar.label}
                          onChange={(e) => {
                            const next = allPillars.map((item, i) =>
                              i === pIdx
                                ? { ...item, label: e.target.value }
                                : item
                            );
                            updateHomepageField("studioPrinciples", next);
                          }}
                          placeholder="Label Pilar"
                          className="w-full rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-semibold uppercase"
                        />
                        <input
                          type="text"
                          value={pillar.value}
                          onChange={(e) => {
                            const next = allPillars.map((item, i) =>
                              i === pIdx
                                ? { ...item, value: e.target.value }
                                : item
                            );
                            updateHomepageField("studioPrinciples", next);
                          }}
                          placeholder="Isi Pilar"
                          className="w-full rounded-lg border border-border bg-surface-elevated px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card B2 — Tim Inti & Kepemimpinan (Hendro, Arif, Ry. Maulana + Tambah/Urutkan/Zoom) */}
            {(() => {
              const teamList: CmsTeamMember[] =
                homepage.teamMembers && homepage.teamMembers.length > 0
                  ? homepage.teamMembers
                  : DEFAULT_TEAM_MEMBERS.map((m, i) =>
                      i === 0
                        ? {
                            ...m,
                            name: homepage.founderName || m.name,
                            role: homepage.founderRole || m.role,
                            imageUrl: homepage.founderImageUrl || m.imageUrl,
                            bio1Id: homepage.founderBio1Id || m.bio1Id,
                            bio2Id: homepage.founderBio2Id || m.bio2Id,
                            bio1En: homepage.founderBio1En || m.bio1En,
                            bio2En: homepage.founderBio2En || m.bio2En,
                          }
                        : m
                    );

              const saveTeamList = (next: CmsTeamMember[]) => {
                updateHomepageField("teamMembers", next);
                if (next[0]) {
                  updateHomepageField("founderName", next[0].name);
                  updateHomepageField("founderRole", next[0].role);
                  updateHomepageField("founderImageUrl", next[0].imageUrl);
                  updateHomepageField("founderBio1Id", next[0].bio1Id);
                  updateHomepageField("founderBio2Id", next[0].bio2Id);
                  updateHomepageField("founderBio1En", next[0].bio1En);
                  updateHomepageField("founderBio2En", next[0].bio2En);
                }
              };

              const updateMember = (
                idx: number,
                patch: Partial<CmsTeamMember>
              ) => {
                const next = teamList.map((m, i) =>
                  i === idx ? { ...m, ...patch } : m
                );
                saveTeamList(next);
              };

              const moveMember = (idx: number, dir: -1 | 1) => {
                const target = idx + dir;
                if (target < 0 || target >= teamList.length) return;
                const next = [...teamList];
                const [moved] = next.splice(idx, 1);
                next.splice(target, 0, moved);
                saveTeamList(next);
              };

              const uploadMemberPhoto = async (
                idx: number,
                e: ChangeEvent<HTMLInputElement>
              ) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                setBusyId(`team-photo-${idx}`);
                try {
                  const newUrl = await uploadImageFile(
                    file,
                    teamList[idx]?.name || "Tim WTK"
                  );
                  if (!newUrl) return;
                  updateMember(idx, { imageUrl: newUrl });
                  notify("Foto anggota tim diperbarui! Klik Simpan Halaman Utama.");
                } catch (err) {
                  notify(
                    err instanceof Error ? err.message : "Gagal unggah foto tim."
                  );
                } finally {
                  setBusyId(null);
                }
              };

              return (
                <div className="space-y-5 rounded-[26px] border border-border bg-surface-elevated p-5 md:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-meta text-ink-muted">
                        TIM INTI &amp; KEPEMIMPINAN ({teamList.length} ORANG)
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        Ganti foto, atur zoom/geser posisi, ubah bio ID/EN, atau geser urutan tampil di Homepage &amp; halaman /studio.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        saveTeamList([
                          ...teamList,
                          {
                            id: `team-${Date.now()}`,
                            name: "Anggota Tim Baru",
                            role: "Creative Specialist",
                            imageUrl: "/images/wtk/founder-hendro-hermawan.jpg",
                            bio1Id: "",
                            bio2Id: "",
                            bio1En: "",
                            bio2En: "",
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg hover:bg-ink/90"
                    >
                      <Plus className="h-3.5 w-3.5 text-accent" />
                      <span>Tambah Anggota Tim</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {teamList.map((member, mIdx) => (
                      <div
                        key={member.id + mIdx}
                        className="grid grid-cols-1 gap-6 rounded-2xl border border-border/80 bg-bg/50 p-4 md:grid-cols-12 md:p-5"
                      >
                        <div className="space-y-3 md:col-span-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                              #{mIdx + 1} · {member.name || "Tim"}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={mIdx === 0}
                                onClick={() => moveMember(mIdx, -1)}
                                title="Geser naik"
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={mIdx === teamList.length - 1}
                                onClick={() => moveMember(mIdx, 1)}
                                title="Geser turun"
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                              {teamList.length > 1 ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    saveTeamList(
                                      teamList.filter((_, i) => i !== mIdx)
                                    )
                                  }
                                  title="Hapus anggota tim"
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink-muted hover:border-error hover:text-error"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              ) : null}
                            </div>
                          </div>

                          <AdminPhotoBox
                            src={member.imageUrl}
                            alt={member.name}
                            aspectClass="aspect-[4/5]"
                            sizes="280px"
                            recommended="960 × 1200 px (4:5 Portrait)"
                            onEditFrame={() =>
                              setFocalEditor({
                                imageUrl: member.imageUrl,
                                title: `Zoom & Posisi — ${member.name}`,
                                aspectClass: "aspect-[4/5]",
                                onSave: (nextUrl) =>
                                  updateMember(mIdx, { imageUrl: nextUrl }),
                              })
                            }
                          />

                          <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-accent">
                            <Upload className="h-3.5 w-3.5" />
                            <span>
                              {busyId === `team-photo-${mIdx}`
                                ? "Mengunggah..."
                                : `Ganti Foto ${member.name.split(" ")[0]}`}
                            </span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/avif"
                              onChange={(e) => uploadMemberPhoto(mIdx, e)}
                              className="hidden"
                            />
                          </label>
                        </div>

                        <div className="space-y-3 md:col-span-8">
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="text-meta block text-ink-muted">
                                Nama Lengkap
                              </label>
                              <input
                                type="text"
                                value={member.name}
                                onChange={(e) =>
                                  updateMember(mIdx, { name: e.target.value })
                                }
                                className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                              />
                            </div>
                            <div>
                              <label className="text-meta block text-ink-muted">
                                Jabatan / Peran
                              </label>
                              <input
                                type="text"
                                value={member.role}
                                onChange={(e) =>
                                  updateMember(mIdx, { role: e.target.value })
                                }
                                className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-meta block text-ink-muted">
                              Bio Paragraf 1 (Indonesia)
                            </label>
                            <textarea
                              rows={2}
                              value={member.bio1Id}
                              onChange={(e) =>
                                updateMember(mIdx, { bio1Id: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-xs leading-relaxed"
                            />
                          </div>
                          <div>
                            <label className="text-meta block text-ink-muted">
                              Bio Paragraf 2 (Indonesia)
                            </label>
                            <textarea
                              rows={2}
                              value={member.bio2Id}
                              onChange={(e) =>
                                updateMember(mIdx, { bio2Id: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-xs leading-relaxed"
                            />
                          </div>
                          <div>
                            <label className="text-meta block text-ink-muted">
                              Bio Paragraph 1 (English)
                            </label>
                            <textarea
                              rows={2}
                              value={member.bio1En}
                              onChange={(e) =>
                                updateMember(mIdx, { bio1En: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-xs leading-relaxed"
                            />
                          </div>
                          <div>
                            <label className="text-meta block text-ink-muted">
                              Bio Paragraph 2 (English)
                            </label>
                            <textarea
                              rows={2}
                              value={member.bio2En}
                              onChange={(e) =>
                                updateMember(mIdx, { bio2En: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-xs leading-relaxed"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Card B3 — Filosofi Band (Halaman Utama) & FAQ (Pertanyaan Umum) */}
            <div className="space-y-6 rounded-[26px] border border-border bg-surface-elevated p-5 md:p-6">
              <div>
                <p className="text-meta text-ink-muted">TEKS FILOSOFI HALAMAN UTAMA (ID &amp; EN)</p>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Filosofi (Indonesia)</label>
                    <textarea
                      rows={2}
                      value={
                        homepage.philosophyHeadlineId ??
                        "Bukan sekadar vendor teknis — kami adalah mitra kreatif yang menyatukan strategi, estetika, dan eksekusi lapangan."
                      }
                      onChange={(e) => updateHomepageField("philosophyHeadlineId", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Philosophy Headline (English)</label>
                    <textarea
                      rows={2}
                      value={
                        homepage.philosophyHeadlineEn ??
                        "More than a production vendor — we unite creative strategy, visual craft, and reliable execution from concept to final delivery."
                      }
                      onChange={(e) => updateHomepageField("philosophyHeadlineEn", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Isi Filosofi (Indonesia)</label>
                    <textarea
                      rows={2}
                      value={
                        homepage.philosophyBodyId ??
                        "Dari identitas merek hingga pameran berskala nasional, setiap karya dirancang agar relevan secara bisnis, kuat secara visual, dan siap dieksekusi nyata."
                      }
                      onChange={(e) => updateHomepageField("philosophyBodyId", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Philosophy Body (English)</label>
                    <textarea
                      rows={2}
                      value={
                        homepage.philosophyBodyEn ??
                        "From corporate brand systems to national exhibitions, every project is engineered for commercial clarity, visual longevity, and real-world impact."
                      }
                      onChange={(e) => updateHomepageField("philosophyBodyEn", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-border/70 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-meta text-ink-muted">FAQ / PERTANYAAN UMUM (HALAMAN UTAMA)</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Tambah, ubah, atau hapus pertanyaan yang tampil di bagian FAQ halaman utama.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const current = homepage.faqItems ?? [];
                      updateHomepageField("faqItems", [
                        ...current,
                        {
                          tagId: "UMUM",
                          tagEn: "GENERAL",
                          qId: "Pertanyaan baru...",
                          qEn: "New question...",
                          aId: "Jawaban...",
                          aEn: "Answer...",
                        },
                      ]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-[11px] font-semibold uppercase text-[#111110]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah FAQ</span>
                  </button>
                </div>

                <div className="mt-4 space-y-4">
                  {(homepage.faqItems ?? []).map((faq, fIdx, allFaqs) => (
                    <div
                      key={fIdx}
                      className="space-y-3 rounded-2xl border border-border bg-bg p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase text-ink-muted">
                          FAQ #{String(fIdx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={fIdx === 0}
                            onClick={() =>
                              updateHomepageField(
                                "faqItems",
                                moveItem(allFaqs, fIdx, fIdx - 1)
                              )
                            }
                            aria-label="Geser FAQ ke atas"
                            title="Geser ke atas"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={fIdx === allFaqs.length - 1}
                            onClick={() =>
                              updateHomepageField(
                                "faqItems",
                                moveItem(allFaqs, fIdx, fIdx + 1)
                              )
                            }
                            aria-label="Geser FAQ ke bawah"
                            title="Geser ke bawah"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                          >
                            <ArrowDown className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = allFaqs.filter((_, i) => i !== fIdx);
                              updateHomepageField("faqItems", next);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] text-ink-muted hover:border-red-500 hover:text-red-500"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <input
                          type="text"
                          value={faq.tagId}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, tagId: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Label Kategori (ID)"
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs uppercase"
                        />
                        <input
                          type="text"
                          value={faq.tagEn}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, tagEn: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Category Tag (EN)"
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs uppercase"
                        />
                        <input
                          type="text"
                          value={faq.qId}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, qId: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Pertanyaan (Indonesia)"
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm font-semibold"
                        />
                        <input
                          type="text"
                          value={faq.qEn}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, qEn: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Question (English)"
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm font-semibold"
                        />
                        <textarea
                          rows={2}
                          value={faq.aId}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, aId: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Jawaban (Indonesia)"
                          className="w-full rounded-xl border border-border bg-surface-elevated p-2.5 text-xs"
                        />
                        <textarea
                          rows={2}
                          value={faq.aEn}
                          onChange={(e) => {
                            const next = allFaqs.map((item, i) =>
                              i === fIdx ? { ...item, aEn: e.target.value } : item
                            );
                            updateHomepageField("faqItems", next);
                          }}
                          placeholder="Answer (English)"
                          className="w-full rounded-xl border border-border bg-surface-elevated p-2.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card C — Dark CTA Banner */}
            <div className="grid grid-cols-1 gap-6 rounded-[26px] border border-border bg-surface-elevated p-5 md:grid-cols-12 md:p-6">
              <div className="space-y-3 md:col-span-4">
                <p className="text-meta text-ink-muted">FOTO BANNER AJAKAN (CTA)</p>
                <AdminPhotoBox
                  src={homepage.ctaImageUrl}
                  alt="Banner CTA WTK"
                  aspectClass="aspect-[16/10]"
                  bgClass="bg-dark-bg"
                  sizes="320px"
                  recommended="1600 × 900 px (16:9 Landscape)"
                  onEditFrame={() =>
                    setFocalEditor({
                      imageUrl: homepage.ctaImageUrl,
                      title: "Foto Banner Ajakan (CTA)",
                      aspectClass: "aspect-[16/10]",
                      onSave: (nextUrl) =>
                        updateHomepageField("ctaImageUrl", nextUrl),
                    })
                  }
                />
                <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-accent">
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {busyId === "hp-ctaImageUrl" ? "Mengunggah..." : "Ganti Foto Banner"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(e) => handleHomepagePhotoChange("ctaImageUrl", "Banner CTA", e)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-4 md:col-span-8">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Banner (Putih)</label>
                    <input
                      type="text"
                      value={homepage.ctaHeadlineTop}
                      onChange={(e) => updateHomepageField("ctaHeadlineTop", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">Judul Highlight (Lime)</label>
                    <input
                      type="text"
                      value={homepage.ctaHeadlineHighlight}
                      onChange={(e) => updateHomepageField("ctaHeadlineHighlight", e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">Teks Ajakan Banner</label>
                  <textarea
                    rows={2}
                    value={homepage.ctaSubcopy}
                    onChange={(e) => updateHomepageField("ctaSubcopy", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Card D — Selected Clients & Institutional Partners Logos */}
            <div className="space-y-4 rounded-[26px] border border-border bg-surface-elevated p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-meta text-ink-muted">
                    LOGO KLIEN &amp; MITRA INSTITUSI ({clientLogos.length})
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                    Ukuran ideal:{" "}
                    <strong className="text-ink">
                      400 × 160 px (PNG Transparan / Landscape)
                    </strong>{" "}
                    • Maks. 5 MB/logo • <strong>Tarik (drag) kartu untuk mengubah urutan</strong>
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-ink hover:bg-accent/90">
                  <Plus className="h-3.5 w-3.5" />
                  <span>
                    {busyId === "hp-clients"
                      ? "Mengunggah Logo..."
                      : "Tambah Logo Klien (Bisa Banyak)"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleAddClientLogos}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {clientLogos.map((client, idx) => {
                  const logoScale =
                    typeof client.scale === "number" && Number.isFinite(client.scale)
                      ? Math.max(0.5, Math.min(2.2, client.scale))
                      : 1;
                  return (
                  <div
                    key={`${client.logo}-${idx}`}
                    draggable
                    onDragStart={(e) => {
                      if ((e.target as HTMLElement).closest("input,button")) {
                        e.preventDefault();
                        return;
                      }
                      setDraggedClientIdx(idx);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverClientIdx(idx);
                    }}
                    onDragLeave={() => setDragOverClientIdx(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleDropClientLogo(idx);
                    }}
                    onDragEnd={() => {
                      setDraggedClientIdx(null);
                      setDragOverClientIdx(null);
                    }}
                    className={`relative cursor-grab space-y-2 rounded-2xl border bg-bg p-3 transition-all active:cursor-grabbing ${
                      dragOverClientIdx === idx && draggedClientIdx !== idx
                        ? "border-ink ring-2 ring-accent scale-[1.02]"
                        : draggedClientIdx === idx
                        ? "border-ink/40 opacity-50"
                        : "border-border hover:border-ink/40"
                    }`}
                  >
                    <span
                      title="Tarik untuk memindahkan posisi"
                      className="absolute left-2 top-2 z-10 inline-flex h-5 w-5 items-center justify-center rounded-full bg-surface text-ink-muted"
                    >
                      <GripVertical className="h-3 w-3" />
                    </span>
                    <div className="absolute right-2 top-2 z-10 flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveClientLogo(idx, -1)}
                        aria-label={`Geser logo ${client.name} ke kiri`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === clientLogos.length - 1}
                        onClick={() => handleMoveClientLogo(idx, 1)}
                        aria-label={`Geser logo ${client.name} ke kanan`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveClientLogo(idx)}
                        aria-label={`Hapus logo ${client.name}`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-error"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="flex h-16 items-center justify-center overflow-hidden rounded-xl bg-white px-3 py-2">
                      <Image
                        src={client.logo}
                        alt={client.name}
                        width={160}
                        height={64}
                        unoptimized={client.logo.startsWith("/api/uploads/")}
                        className="h-full w-full object-contain transition-transform duration-150"
                        style={
                          Math.abs(logoScale - 1) > 0.005
                            ? { transform: `scale(${logoScale})` }
                            : undefined
                        }
                      />
                    </div>
                    {/* Kontrol Perbesar / Perkecil Ukuran Logo */}
                    <div
                      draggable={false}
                      onMouseDown={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 rounded-lg border border-border/70 bg-surface-elevated px-2 py-1"
                    >
                      <button
                        type="button"
                        onClick={() => handleScaleClientLogo(idx, logoScale - 0.1, true)}
                        disabled={logoScale <= 0.5}
                        title="Perkecil logo (-10%)"
                        aria-label={`Perkecil logo ${client.name}`}
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surface text-xs font-bold text-ink hover:bg-accent hover:text-bg disabled:opacity-30"
                      >
                        −
                      </button>
                      <input
                        type="range"
                        min={0.5}
                        max={2.2}
                        step={0.05}
                        value={logoScale}
                        onChange={(e) =>
                          handleScaleClientLogo(idx, parseFloat(e.target.value), false)
                        }
                        onMouseUp={(e) =>
                          handleScaleClientLogo(
                            idx,
                            parseFloat((e.target as HTMLInputElement).value),
                            true
                          )
                        }
                        onTouchEnd={(e) =>
                          handleScaleClientLogo(
                            idx,
                            parseFloat((e.target as HTMLInputElement).value),
                            true
                          )
                        }
                        aria-label={`Ukuran logo ${client.name}`}
                        className="h-1.5 w-full min-w-0 cursor-pointer accent-accent"
                      />
                      <button
                        type="button"
                        onClick={() => handleScaleClientLogo(idx, logoScale + 0.1, true)}
                        disabled={logoScale >= 2.2}
                        title="Perbesar logo (+10%)"
                        aria-label={`Perbesar logo ${client.name}`}
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surface text-xs font-bold text-ink hover:bg-accent hover:text-bg disabled:opacity-30"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => handleScaleClientLogo(idx, 1, true)}
                        title="Klik untuk reset ke 100%"
                        className="w-9 shrink-0 text-right font-mono text-[10px] text-ink-secondary hover:text-ink"
                      >
                        {Math.round(logoScale * 100)}%
                      </button>
                    </div>
                    <input
                      type="text"
                      value={client.name}
                      onChange={(e) => handleRenameClientLogo(idx, e.target.value)}
                      placeholder="Nama Klien"
                      className="w-full rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-center text-[11px] font-medium text-ink"
                    />
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BAGIAN 1 — INFORMASI KONTAK & STUDIO
        ============================================================ */}
        <section id="bagian-kontak" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">01 / KONTAK &amp; STUDIO</p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Informasi Kontak &amp; Alamat WTK
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={busyId === "settings"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-bg hover:bg-ink/90 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5 text-accent" />
              <span>
                {busyId === "settings" ? "Menyimpan..." : "Simpan Info Kontak"}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-[26px] border border-border bg-surface-elevated p-6 sm:grid-cols-2">
            <div>
              <label className="text-meta block text-ink-muted">Email Bisnis</label>
              <input
                type="text"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-meta block text-ink-muted">
                No. Telepon / WhatsApp
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) =>
                  setSettings({ ...settings, phone: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-meta block text-ink-muted">Alamat Studio</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) =>
                  setSettings({ ...settings, address: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-meta block text-ink-muted">Jam Operasional</label>
              <input
                type="text"
                value={settings.operatingHours}
                onChange={(e) =>
                  setSettings({ ...settings, operatingHours: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-meta block text-ink-muted">Tagline Studio</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) =>
                  setSettings({ ...settings, tagline: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-meta block text-ink-muted">
                Judul Halaman Kontak (/contact)
              </label>
              <input
                type="text"
                value={
                  homepage.contactHeadline ??
                  "HAVE A GOOD IDEA? LET'S MAKE IT HAPPEN."
                }
                onChange={(e) =>
                  updateHomepageField("contactHeadline", e.target.value)
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm font-semibold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-meta block text-ink-muted">
                Deskripsi Singkat di Footer
              </label>
              <textarea
                rows={2}
                value={
                  homepage.footerDescription ??
                  "PT Warna Timur Kreasindo — Creative Innovation Space transforming ideas into meaningful visual experiences, brands, and communication."
                }
                onChange={(e) =>
                  updateHomepageField("footerDescription", e.target.value)
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-bg p-3 text-sm"
              />
            </div>
            <div className="sm:col-span-2 border-t border-border/70 pt-4">
              <label className="text-meta block text-ink-muted">
                Link Sosial Media (Tampil di Footer)
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(settings.socials ?? []).map((soc, sIdx) => (
                  <div
                    key={`${soc.label}-${sIdx}`}
                    className="space-y-1.5 rounded-xl border border-border bg-bg p-2.5"
                  >
                    <input
                      type="text"
                      value={soc.label}
                      placeholder="Nama (mis. Instagram)"
                      onChange={(e) => {
                        const next = settings.socials.map((item, i) =>
                          i === sIdx ? { ...item, label: e.target.value } : item
                        );
                        setSettings({ ...settings, socials: next });
                      }}
                      className="w-full rounded-lg border border-border bg-surface-elevated px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={soc.href}
                      placeholder="https://instagram.com/..."
                      onChange={(e) => {
                        const next = settings.socials.map((item, i) =>
                          i === sIdx ? { ...item, href: e.target.value } : item
                        );
                        setSettings({ ...settings, socials: next });
                      }}
                      className="w-full rounded-lg border border-border bg-surface-elevated px-2.5 py-1.5 font-mono text-[11px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BAGIAN 2 — PORTOFOLIO (FOTO + TEKS DALAM 1 KARTU)
        ============================================================ */}
        <section id="bagian-portofolio" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">02 / PORTOFOLIO</p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Foto &amp; Keterangan Proyek
              </h2>
            </div>
            <button
              type="button"
              onClick={handleAddProject}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-ink hover:bg-accent/90"
            >
              <Plus className="h-4 w-4" />
              <span>Tambah Proyek Baru</span>
            </button>
          </div>

          <div className="space-y-6">
            {projects.map((project, pIdx) => (
              <div
                key={project.id}
                className="grid grid-cols-1 gap-6 rounded-[26px] border border-border bg-surface-elevated p-5 md:grid-cols-12 md:p-6"
              >
                {/* Kiri: Preview Foto + Tombol Ganti Foto Langsung */}
                <div className="space-y-3 md:col-span-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111110]">
                      #{String(pIdx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={pIdx === 0 || busyId === `move-proj-${project.id}`}
                        onClick={() => handleMoveProject(pIdx, -1)}
                        aria-label="Geser proyek ke atas"
                        title="Pindah ke atas"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[10px] text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" />
                        <span>Naik</span>
                      </button>
                      <button
                        type="button"
                        disabled={
                          pIdx === projects.length - 1 ||
                          busyId === `move-proj-${project.id}`
                        }
                        onClick={() => handleMoveProject(pIdx, 1)}
                        aria-label="Geser proyek ke bawah"
                        title="Pindah ke bawah"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[10px] text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" />
                        <span>Turun</span>
                      </button>
                    </div>
                  </div>
                  <AdminPhotoBox
                    src={project.coverImageUrl}
                    alt={project.title}
                    aspectClass="aspect-[16/10]"
                    recommended="1600 × 900 px (16:9 Landscape)"
                    onEditFrame={() =>
                      setFocalEditor({
                        imageUrl: project.coverImageUrl,
                        title: `Foto Sampul — ${project.title}`,
                        aspectClass: "aspect-[16/10]",
                        onSave: (nextUrl) =>
                          updateProjectField(project.id, "coverImageUrl", nextUrl),
                      })
                    }
                  />
                  <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-accent">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {busyId === `img-${project.id}`
                        ? "Mengunggah Foto..."
                        : "Ganti Foto Proyek"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={(e) => handleProjectPhotoChange(project, e)}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Kanan: Edit Semua Keterangan Langsung */}
                <div className="space-y-4 md:col-span-8">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="text-meta block text-ink-muted">
                        Judul Proyek
                      </label>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) =>
                          updateProjectField(project.id, "title", e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-meta block text-ink-muted">
                        Nama Klien
                      </label>
                      <input
                        type="text"
                        value={project.clientName}
                        onChange={(e) =>
                          updateProjectField(
                            project.id,
                            "clientName",
                            e.target.value
                          )
                        }
                        className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-meta block text-ink-muted">
                          Kategori
                        </label>
                        <select
                          value={project.category}
                          onChange={(e) =>
                            updateProjectField(
                              project.id,
                              "category",
                              e.target.value as ProjectCategory
                            )
                          }
                          className="mt-1 w-full rounded-xl border border-border bg-bg px-2.5 py-2 text-xs"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-meta block text-ink-muted">
                          Tahun
                        </label>
                        <input
                          type="text"
                          value={project.year}
                          onChange={(e) =>
                            updateProjectField(project.id, "year", e.target.value)
                          }
                          className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-meta block text-ink-muted">
                      Keterangan / Deskripsi Proyek
                    </label>
                    <textarea
                      rows={2}
                      value={project.summary}
                      onChange={(e) =>
                        updateProjectField(project.id, "summary", e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-3 text-sm"
                    />
                  </div>

                  {/* Multi-Photo Gallery Strip for Project */}
                  <div className="rounded-2xl border border-border/70 bg-bg/70 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-meta block text-ink-muted">
                          Foto Galeri Tambahan ({project.gallery.length})
                        </span>
                        <span className="font-mono text-[10px] text-ink-secondary">
                          Ukuran ideal: 1600 × 900 px (16:9 Landscape · Maks. 5 MB/foto)
                        </span>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-ink hover:bg-accent/90">
                        <Plus className="h-3 w-3" />
                        <span>
                          {busyId === `gal-${project.id}`
                            ? "Mengunggah..."
                            : "Tambah Banyak Foto"}
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          onChange={(e) =>
                            handleAddProjectGalleryPhotos(project, e)
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                    {project.gallery.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.gallery.map((g, gIdx) => (
                          <div
                            key={g.src + gIdx}
                            className="relative h-14 w-20 overflow-hidden rounded-lg border border-border bg-surface"
                          >
                            <Image
                              src={parseImageFrame(g.src).src}
                              alt={g.alt || project.title}
                              fill
                              unoptimized={
                                parseImageFrame(g.src).src.startsWith("/api/uploads/") ||
                                parseImageFrame(g.src).src.includes(".supabase.co/storage/")
                              }
                              style={parseImageFrame(g.src).style}
                              sizes="80px"
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setFocalEditor({
                                  imageUrl: g.src,
                                  title: `Foto Galeri #${gIdx + 1} — ${project.title}`,
                                  aspectClass: "aspect-[16/10]",
                                  onSave: (nextUrl) => {
                                    const nextGallery = project.gallery.map(
                                      (item, idx2) =>
                                        idx2 === gIdx
                                          ? { ...item, src: nextUrl }
                                          : item
                                    );
                                    updateProjectField(
                                      project.id,
                                      "gallery",
                                      nextGallery
                                    );
                                  },
                                })
                              }
                              aria-label="Zoom & geser foto galeri"
                              title="Zoom & Geser"
                              className="absolute left-1 top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#111110]/85 text-[#D9FF45] hover:bg-[#D9FF45] hover:text-[#111110]"
                            >
                              <SlidersHorizontal className="h-2.5 w-2.5" />
                            </button>
                            <div className="absolute inset-x-1 bottom-1 flex items-center justify-between gap-0.5">
                              <button
                                type="button"
                                disabled={gIdx === 0}
                                onClick={() =>
                                  handleMoveProjectGalleryPhoto(project, gIdx, -1)
                                }
                                aria-label="Geser foto galeri ke kiri"
                                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ink/85 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                              >
                                <ArrowLeft className="h-2.5 w-2.5" />
                              </button>
                              <button
                                type="button"
                                disabled={gIdx === project.gallery.length - 1}
                                onClick={() =>
                                  handleMoveProjectGalleryPhoto(project, gIdx, 1)
                                }
                                aria-label="Geser foto galeri ke kanan"
                                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ink/85 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                              >
                                <ArrowRight className="h-2.5 w-2.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveProjectGalleryPhoto(project, gIdx)
                              }
                              aria-label="Hapus foto galeri"
                              className="absolute right-1 top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-error"
                            >
                              <X className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* YouTube Video Links (Ideal for Corporate Film & Brand Activation) */}
                  <div className="rounded-2xl border border-border/70 bg-bg/70 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-meta text-ink-muted">
                        <Film className="h-3.5 w-3.5 text-ink" />
                        <span>
                          Link Video YouTube ({(project.videoUrls ?? []).length})
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-ink-secondary">
                        Tempel link YouTube lalu klik Tambah (langsung tersimpan)
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="url"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={ytDrafts[project.id] ?? ""}
                        onChange={(e) =>
                          setYtDrafts((prev) => ({
                            ...prev,
                            [project.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddProjectVideo(project);
                          }
                        }}
                        className="flex-1 rounded-xl border border-border bg-surface-elevated px-3 py-2 font-mono text-xs text-ink"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddProjectVideo(project)}
                        disabled={busyId === `yt-${project.id}`}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-ink hover:bg-accent/90 disabled:opacity-50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>
                          {busyId === `yt-${project.id}`
                            ? "Menyimpan..."
                            : "Tambah Link YouTube"}
                        </span>
                      </button>
                    </div>

                    {(project.videoUrls ?? []).length > 0 ? (
                      <div className="mt-2.5 space-y-1.5">
                        {(project.videoUrls ?? []).map((url, vIdx) => (
                          <div
                            key={`${url}-${vIdx}`}
                            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-1.5"
                          >
                            <span className="truncate font-mono text-[11px] text-ink">
                              {vIdx + 1}. {url}
                            </span>
                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                disabled={vIdx === 0}
                                onClick={() =>
                                  handleMoveProjectVideo(project, vIdx, -1)
                                }
                                aria-label="Geser video ke atas"
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={vIdx === (project.videoUrls ?? []).length - 1}
                                onClick={() =>
                                  handleMoveProjectVideo(project, vIdx, 1)
                                }
                                aria-label="Geser video ke bawah"
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleRemoveProjectVideo(project, vIdx)
                                }
                                aria-label="Hapus link YouTube"
                                className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-error"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
                    <div className="flex flex-wrap items-center gap-4">
                      <select
                        aria-label="Status proyek"
                        value={project.status}
                        onChange={(e) =>
                          updateProjectField(
                            project.id,
                            "status",
                            e.target.value as PublishStatus
                          )
                        }
                        className="rounded-full border border-border bg-bg px-3 py-1.5 font-mono text-[11px] uppercase"
                      >
                        <option value="published">Tayang (Published)</option>
                        <option value="draft">Sembunyikan (Draft)</option>
                      </select>
                      <label className="inline-flex items-center gap-2 text-xs text-ink">
                        <input
                          type="checkbox"
                          checked={project.featured}
                          onChange={(e) =>
                            updateProjectField(
                              project.id,
                              "featured",
                              e.target.checked
                            )
                          }
                          className="h-4 w-4 accent-ink"
                        />
                        <span>Tampil di Homepage</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(project)}
                        disabled={busyId === `del-${project.id}`}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-2 text-xs text-ink-muted hover:border-error hover:text-error"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hapus</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveProject(project)}
                        disabled={busyId === project.id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-bg hover:bg-ink/90 disabled:opacity-50"
                      >
                        <Save className="h-3.5 w-3.5 text-accent" />
                        <span>
                          {busyId === project.id ? "Menyimpan..." : "Simpan"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            BAGIAN 3 — LAYANAN STUDIO (MULTI-FOTO PER BIDANG PEKERJAAN)
        ============================================================ */}
        <section id="bagian-layanan" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">
                03 / BIDANG PEKERJAAN &amp; GALERI FOTO
              </p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Layanan Studio (Bisa Tambah Banyak Foto)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={busyId === "settings"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg hover:bg-ink/90 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5 text-accent" />
              <span>Simpan Judul Layanan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-[24px] border border-border bg-surface-elevated p-5 sm:grid-cols-2">
            <div>
              <label className="text-meta block text-ink-muted">
                Judul Seksi Layanan
              </label>
              <input
                type="text"
                value={homepage.servicesHeadline ?? "WHAT WE CREATE."}
                onChange={(e) =>
                  updateHomepageField("servicesHeadline", e.target.value)
                }
                className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="text-meta block text-ink-muted">
                Deskripsi Pengantar Layanan
              </label>
              <input
                type="text"
                value={
                  homepage.servicesDescription ??
                  "Six core creative disciplines built for brands, institutions, and ambitious businesses."
                }
                onChange={(e) =>
                  updateHomepageField("servicesDescription", e.target.value)
                }
                className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((svc, sIdx) => {
              const svcImages = svc.images ?? [];
              return (
                <div
                  key={svc.id}
                  className="space-y-4 rounded-[26px] border border-border bg-surface-elevated p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                        {svc.indexCode}
                      </span>
                      <button
                        type="button"
                        disabled={sIdx === 0 || busyId === `move-svc-${svc.id}`}
                        onClick={() => handleMoveService(sIdx, -1)}
                        aria-label="Geser layanan ke sebelumnya"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-bg text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={
                          sIdx === services.length - 1 ||
                          busyId === `move-svc-${svc.id}`
                        }
                        onClick={() => handleMoveService(sIdx, 1)}
                        aria-label="Geser layanan ke berikutnya"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-bg text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink bg-bg px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-accent">
                      <Plus className="h-3.5 w-3.5" />
                      <span>
                        {busyId === `svc-img-${svc.id}`
                          ? "Mengunggah..."
                          : "Tambah Foto (Bisa Banyak)"}
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        onChange={(e) => handleAddServicePhotos(svc, e)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Multi-Photo Grid per Discipline */}
                  <div className="rounded-xl border border-border/70 bg-bg/80 px-3 py-1.5 font-mono text-[10px] text-ink-secondary">
                    Ukuran ideal: <strong className="text-ink">1200 × 900 px (4:3 Landscape)</strong> • Maks. 5 MB/foto
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {svcImages.map((imgUrl, idx) => (
                      <div
                        key={imgUrl + idx}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface"
                      >
                        <Image
                          src={imgUrl}
                          alt={`${svc.title} ${idx + 1}`}
                          fill
                          unoptimized={imgUrl.startsWith("/api/uploads/")}
                          sizes="160px"
                          className="object-cover"
                        />
                        <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveServicePhoto(svc, idx, -1)}
                            aria-label="Geser foto layanan ke kiri"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/85 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                          >
                            <ArrowLeft className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === svcImages.length - 1}
                            onClick={() => handleMoveServicePhoto(svc, idx, 1)}
                            aria-label="Geser foto layanan ke kanan"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/85 text-bg hover:bg-accent hover:text-ink disabled:opacity-30"
                          >
                            <ArrowRight className="h-2.5 w-2.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveServicePhoto(svc, idx)}
                          aria-label="Hapus foto layanan"
                          className="absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink/80 text-bg hover:bg-error"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={svc.title}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === svc.id ? { ...s, title: e.target.value } : s
                        )
                      )
                    }
                    className="w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={svc.summary}
                    onChange={(e) =>
                      setServices((prev) =>
                        prev.map((s) =>
                          s.id === svc.id
                            ? { ...s, summary: e.target.value }
                            : s
                        )
                      )
                    }
                    className="w-full rounded-xl border border-border bg-bg p-3 text-xs leading-relaxed"
                  />
                  <div>
                    <label className="text-meta block text-[10px] text-ink-muted">
                      Ruang Lingkup / Deliverables (1 baris per poin)
                    </label>
                    <textarea
                      rows={3}
                      value={(svc.deliverables ?? []).join("\n")}
                      onChange={(e) => {
                        const list = e.target.value
                          .split("\n")
                          .map((d) => d.trim())
                          .filter(Boolean);
                        setServices((prev) =>
                          prev.map((s) =>
                            s.id === svc.id ? { ...s, deliverables: list } : s
                          )
                        );
                      }}
                      className="mt-1 w-full rounded-xl border border-border bg-bg p-2.5 font-mono text-[11px] leading-relaxed"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {svcImages.length} Foto tersimpan
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSaveService(svc)}
                      disabled={busyId === svc.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-bg hover:bg-ink/90"
                    >
                      <Save className="h-3 w-3 text-accent" />
                      <span>
                        {busyId === svc.id ? "Menyimpan..." : "Simpan"}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            BAGIAN 4 — SHOWREEL & VIDEO YOUTUBE KHUSUS HALAMAN /SHOWREEL
        ============================================================ */}
        <section id="bagian-showreel" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">
                04 / HALAMAN SHOWREEL &amp; VIDEO YOUTUBE
              </p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Kelola Video Showreel YouTube
              </h2>
            </div>
            <Link
              href="/id#showreel"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-surface-elevated px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-accent"
            >
              <span>Lihat Showreel di Homepage</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-5 rounded-[26px] border border-border bg-surface-elevated p-5 md:p-6">
            <div className="grid grid-cols-1 gap-3 border-b border-border/70 pb-4 sm:grid-cols-2">
              <div>
                <label className="text-meta block text-ink-muted">
                  Judul Halaman Showreel
                </label>
                <input
                  type="text"
                  value={homepage.showreelHeadline ?? "FILM, MOTION & SHOWREEL."}
                  onChange={(e) =>
                    updateHomepageField("showreelHeadline", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="text-meta block text-ink-muted">
                  Deskripsi Halaman Showreel
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={
                      homepage.showreelDescription ??
                      "Kumpulan produksi corporate film, brand activation, event opener, dan motion visual PT Warna Timur Kreasindo."
                    }
                    onChange={(e) =>
                      updateHomepageField("showreelDescription", e.target.value)
                    }
                    className="flex-1 rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    disabled={busyId === "settings"}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg hover:bg-ink/90"
                  >
                    <Save className="h-3.5 w-3.5 text-accent" />
                    <span>Simpan</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-ink-secondary">
              Tambahkan video YouTube khusus untuk halaman <strong>Showreel</strong> di sini (otomatis digabungkan dengan video motion Hero dan link YouTube pada proyek Portofolio).
            </p>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-4">
                <label className="text-meta block text-ink-muted">Judul Video</label>
                <input
                  type="text"
                  placeholder="Contoh: Corporate Film Company Profile"
                  value={showreelDraft.title}
                  onChange={(e) =>
                    setShowreelDraft((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
                />
              </div>
              <div className="md:col-span-3">
                <label className="text-meta block text-ink-muted">Klien (Opsional)</label>
                <input
                  type="text"
                  placeholder="Contoh: Bank Jago / BUMA"
                  value={showreelDraft.client}
                  onChange={(e) =>
                    setShowreelDraft((prev) => ({ ...prev, client: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
                />
              </div>
              <div className="md:col-span-5">
                <label className="text-meta block text-ink-muted">Link YouTube</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={showreelDraft.url}
                    onChange={(e) =>
                      setShowreelDraft((prev) => ({ ...prev, url: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddShowreelVideo();
                      }
                    }}
                    className="flex-1 rounded-xl border border-border bg-bg px-3 py-2 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddShowreelVideo}
                    disabled={busyId === "showreel-add"}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-ink hover:bg-accent/90 disabled:opacity-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>
                      {busyId === "showreel-add" ? "Menyimpan..." : "Tambah"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {showreelVideos.length > 0 ? (
              <div className="space-y-2 border-t border-border/70 pt-4">
                {showreelVideos.map((v, idx) => (
                  <div
                    key={`${v.url}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-bg px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink">
                        {idx + 1}. {v.title}{" "}
                        {v.client ? (
                          <span className="font-mono text-[11px] font-normal text-ink-muted">
                            — {v.client}
                          </span>
                        ) : null}
                      </p>
                      <p className="truncate font-mono text-[11px] text-ink-secondary">
                        {v.url}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveShowreelVideo(idx, -1)}
                        aria-label={`Geser video ${v.title} ke atas`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === showreelVideos.length - 1}
                        onClick={() => handleMoveShowreelVideo(idx, 1)}
                        aria-label={`Geser video ${v.title} ke bawah`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveShowreelVideo(idx)}
                        aria-label={`Hapus video ${v.title}`}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-ink-muted hover:border-error hover:text-error"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* ============================================================
            BAGIAN 5 — PROSES KERJA (FROM IDEAS TO IMPACT)
        ============================================================ */}
        <section id="bagian-proses" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-meta text-ink-muted">
                05 / PROSES KREATIF (4 TAHAP)
              </p>
              <h2 className="text-editorial-h2 mt-1 text-ink">
                Edit Bagian &ldquo;From Ideas to Impact&rdquo;
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={busyId === "settings"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-bg hover:bg-ink/90 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5 text-accent" />
              <span>
                {busyId === "settings" ? "Menyimpan..." : "Simpan Proses Kerja"}
              </span>
            </button>
          </div>

          <div className="space-y-5 rounded-[26px] border border-border bg-surface-elevated p-5 md:p-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-meta block text-ink-muted">
                  Judul Proses Kerja
                </label>
                <input
                  type="text"
                  value={homepage.processHeadline ?? "FROM IDEAS TO IMPACT."}
                  onChange={(e) =>
                    updateHomepageField("processHeadline", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="text-meta block text-ink-muted">
                  Deskripsi Pengantar Proses
                </label>
                <input
                  type="text"
                  value={
                    homepage.processDescription ??
                    "A clear four-stage methodology aligning strategic discovery with expressive visual execution."
                  }
                  onChange={(e) =>
                    updateHomepageField("processDescription", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(
                homepage.processSteps ?? [
                  {
                    index: "01",
                    phase: "DISCOVER",
                    title: "Understanding the challenge.",
                    description:
                      "Deep immersion into business objectives, audience expectations, and institutional context.",
                  },
                  {
                    index: "02",
                    phase: "STRATEGIZE",
                    title: "Developing creative direction.",
                    description:
                      "Translating research into clear positioning, narrative architecture, and art direction.",
                  },
                  {
                    index: "03",
                    phase: "CREATE",
                    title: "Turning ideas into visual experiences.",
                    description:
                      "Crafting brand systems, photography, films, and editorial assets with precision.",
                  },
                  {
                    index: "04",
                    phase: "DELIVER",
                    title: "Producing meaningful results.",
                    description:
                      "Production-ready rollout across print, digital, spatial, and campaign touchpoints.",
                  },
                ]
              ).map((step, idx, allSteps) => (
                <div
                  key={step.index}
                  className="space-y-2.5 rounded-2xl border border-border bg-bg p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                      {step.index}
                    </span>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        const reordered = moveItem(allSteps, idx, idx - 1).map(
                          (s, i) => ({
                            ...s,
                            index: String(i + 1).padStart(2, "0"),
                          })
                        );
                        updateHomepageField("processSteps", reordered);
                      }}
                      aria-label="Geser tahap ke kiri"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                    >
                      <ArrowLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === allSteps.length - 1}
                      onClick={() => {
                        const reordered = moveItem(allSteps, idx, idx + 1).map(
                          (s, i) => ({
                            ...s,
                            index: String(i + 1).padStart(2, "0"),
                          })
                        );
                        updateHomepageField("processSteps", reordered);
                      }}
                      aria-label="Geser tahap ke kanan"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-ink-muted hover:border-ink hover:text-ink disabled:opacity-30"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <input
                      type="text"
                      value={step.phase}
                      onChange={(e) => {
                        const next = allSteps.map((s, i) =>
                          i === idx ? { ...s, phase: e.target.value } : s
                        );
                        updateHomepageField("processSteps", next);
                      }}
                      className="flex-1 rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs font-semibold uppercase"
                    />
                  </div>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const next = allSteps.map((s, i) =>
                        i === idx ? { ...s, title: e.target.value } : s
                      );
                      updateHomepageField("processSteps", next);
                    }}
                    className="w-full rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-sm font-medium"
                  />
                  <textarea
                    rows={2}
                    value={step.description}
                    onChange={(e) => {
                      const next = allSteps.map((s, i) =>
                        i === idx ? { ...s, description: e.target.value } : s
                      );
                      updateHomepageField("processSteps", next);
                    }}
                    className="w-full rounded-lg border border-border bg-surface-elevated p-2.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ImageFocalEditorModal
        open={Boolean(focalEditor)}
        imageUrl={focalEditor?.imageUrl ?? ""}
        title={focalEditor?.title}
        aspectClass={focalEditor?.aspectClass}
        onClose={() => setFocalEditor(null)}
        onSave={(nextUrl) => {
          focalEditor?.onSave(nextUrl);
          notify(
            "Posisi & zoom foto diterapkan! Jangan lupa klik tombol Simpan."
          );
        }}
      />
    </div>
  );
}
