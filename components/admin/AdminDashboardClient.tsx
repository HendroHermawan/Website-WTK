"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Layers,
  BookOpen,
  Image as ImageIcon,
  Mail,
  Search,
  Download,
  LogOut,
  Plus,
  Trash2,
  Copy,
  Check,
  ArrowUpRight,
  Edit3,
  Upload,
  ShieldCheck,
  Database,
} from "lucide-react";
import { ProjectDetailEditor } from "@/components/admin/ProjectDetailEditor";
import { PROJECT_CATEGORIES } from "@/data/projects";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
  CmsMediaAsset,
  CmsInquiry,
  PublishStatus,
} from "@/lib/cms/types";

type AdminSection =
  | "overview"
  | "portfolio"
  | "services"
  | "journal"
  | "media"
  | "contact"
  | "seo";

interface AdminDashboardClientProps {
  mode: "local" | "supabase";
  adminEmail: string | null;
  initialProjects: CmsProject[];
  initialServices: CmsService[];
  initialJournal: CmsJournalArticle[];
  initialSettings: CmsSiteSettings;
  initialMedia: CmsMediaAsset[];
  initialInquiries: CmsInquiry[];
}

const NAV_TABS: {
  id: AdminSection;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "portfolio", label: "Portfolio", icon: Briefcase },
  { id: "services", label: "Services", icon: Layers },
  { id: "journal", label: "Journal", icon: BookOpen },
  { id: "media", label: "Images", icon: ImageIcon },
  { id: "contact", label: "Contact Info", icon: Mail },
  { id: "seo", label: "SEO Metadata", icon: Search },
];

export function AdminDashboardClient({
  mode,
  adminEmail,
  initialProjects,
  initialServices,
  initialJournal,
  initialSettings,
  initialMedia,
  initialInquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("overview");
  const [projects, setProjects] = useState<CmsProject[]>(initialProjects);
  const [services, setServices] = useState<CmsService[]>(initialServices);
  const [journal, setJournal] = useState<CmsJournalArticle[]>(initialJournal);
  const [settings, setSettings] = useState<CmsSiteSettings>(initialSettings);
  const [media, setMedia] = useState<CmsMediaAsset[]>(initialMedia);
  const [inquiries] = useState<CmsInquiry[]>(initialInquiries);

  const [editingProject, setEditingProject] = useState<CmsProject | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<"all" | PublishStatus>("all");

  const [editingService, setEditingService] = useState<CmsService | null>(null);
  const [editingArticle, setEditingArticle] =
    useState<CmsJournalArticle | null>(null);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [uploadAlt, setUploadAlt] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3600);
  };

  const handleSignOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- PROJECT CRUD ---
  const saveProject = async (updated: CmsProject) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "project", payload: updated }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Failed to save project.");
        return;
      }

      setProjects((prev) => {
        const exists = prev.some((p) => p.id === updated.id);
        const nextItem = {
          ...updated,
          id: json.data?.id ?? updated.id,
        };
        return exists
          ? prev.map((p) => (p.id === updated.id ? nextItem : p))
          : [nextItem, ...prev];
      });
      setEditingProject(null);
      notify(
        mode === "local"
          ? "Tersimpan permanen! Jalankan PUBLISH-TO-ONLINE.bat untuk update ke internet."
          : "Project saved to Supabase."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleProjectStatus = async (project: CmsProject) => {
    const nextStatus: PublishStatus =
      project.status === "published" ? "draft" : "published";
    await saveProject({ ...project, status: nextStatus });
  };

  const deleteProject = async (id: string) => {
    const res = await fetch("/api/admin/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "project", id }),
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("Project deleted.");
    }
  };

  const createBlankProject = (): CmsProject => ({
    id: `demo-new-${Date.now()}`,
    slug: `new-project-${projects.length + 1}`,
    indexCode: String(projects.length + 1).padStart(2, "0"),
    sortOrder: projects.length + 1,
    title: "Untitled Project",
    clientName: "DEMO — Client Name",
    sector: "Corporate",
    category: "Branding & Identity",
    year: "2026",
    summary: "Brief editorial summary of the project and its core visual goal.",
    overview: "",
    backgroundChallenge: [],
    creativeStrategy: { headline: "", points: [] },
    visualExploration: { summary: "", pillars: [], images: [] },
    finalOutcome: { summary: "", highlights: [] },
    deliverables: ["Brand Identity"],
    coverImageUrl: "/images/work-01-brand.jpg",
    coverAlt: "Project cover",
    aspect: "16/10",
    gallery: [],
    featured: false,
    isDemo: true,
    seoTitle: "",
    seoDescription: "",
    seoOgImage: "",
    status: "draft",
  });

  // --- SERVICE CRUD ---
  const saveService = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "service", payload: editingService }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Failed to save service.");
        return;
      }
      setServices((prev) => {
        const exists = prev.some((s) => s.id === editingService.id);
        const nextItem = { ...editingService, id: json.data?.id ?? editingService.id };
        return exists
          ? prev.map((s) => (s.id === editingService.id ? nextItem : s))
          : [...prev, nextItem];
      });
      setEditingService(null);
      notify("Service updated.");
    } finally {
      setSaving(false);
    }
  };

  // --- JOURNAL CRUD ---
  const saveArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "journal", payload: editingArticle }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Failed to save article.");
        return;
      }
      setJournal((prev) => {
        const exists = prev.some((a) => a.id === editingArticle.id);
        const nextItem = { ...editingArticle, id: json.data?.id ?? editingArticle.id };
        return exists
          ? prev.map((a) => (a.id === editingArticle.id ? nextItem : a))
          : [nextItem, ...prev];
      });
      setEditingArticle(null);
      notify("Journal article saved.");
    } finally {
      setSaving(false);
    }
  };

  // --- SETTINGS (CONTACT + SEO) ---
  const saveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: "settings", payload: settings }),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Validation error while saving settings.");
        return;
      }
      notify(
        mode === "local"
          ? "Kontak & SEO tersimpan permanen! Refresh website untuk melihat perubahan."
          : "Site settings saved to Supabase."
      );
    } finally {
      setSaving(false);
    }
  };

  // --- MEDIA UPLOAD ---
  const handleMediaUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", uploadAlt || file.name);
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Image upload failed.");
        return;
      }
      if (json.data) {
        setMedia((prev) => [
          {
            id: json.data.id,
            fileName: json.data.file_name,
            storagePath: json.data.storage_path,
            publicUrl: json.data.public_url,
            altText: json.data.alt_text,
            mimeType: json.data.mime_type,
            sizeBytes: json.data.size_bytes,
          },
          ...prev,
        ]);
      }
      setUploadAlt("");
      notify(json.message || "Image uploaded to Supabase Storage.");
    } finally {
      setSaving(false);
      e.target.value = "";
    }
  };

  const deleteMedia = async (asset: CmsMediaAsset) => {
    const res = await fetch("/api/admin/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: asset.id, storagePath: asset.storagePath }),
    });
    if (res.ok) {
      setMedia((prev) => prev.filter((m) => m.id !== asset.id));
      notify("Media asset removed.");
    }
  };

  const copyMediaUrl = (url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1800);
  };

  const publishedProjects = projects.filter((p) => p.status === "published").length;
  const draftProjects = projects.length - publishedProjects;
  const publishedJournal = journal.filter((j) => j.status === "published").length;

  const filteredPortfolio = projects.filter((p) => {
    const matchesCat =
      portfolioFilter === "All" || p.category === portfolioFilter;
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesCat && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link href="/" className="shrink-0 text-base font-semibold tracking-[-0.04em]">
              WTK
            </Link>
            <span className="hidden h-4 w-px bg-border sm:inline-block" />
            <span className="text-meta hidden text-ink-muted sm:inline">
              CMS Admin
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-success/40 bg-success/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-success"
            >
              <Database className="h-3 w-3 shrink-0" />
              <span>{mode === "supabase" ? "Supabase Live" : "Local CMS Active"}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {adminEmail ? (
              <span className="hidden font-mono text-[11px] text-ink-muted md:inline">
                {adminEmail}
              </span>
            ) : null}
            <button
              type="button"
              onClick={async () => {
                const res = await fetch("/api/admin/backup");
                if (!res.ok) {
                  notify("Backup export failed.");
                  return;
                }
                const blob = await res.blob();
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `wtk-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
                document.body.appendChild(link);
                link.click();
                link.remove();
                URL.revokeObjectURL(url);
                notify("JSON backup exported.");
              }}
              aria-label="Export JSON Backup"
              className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink hover:border-ink sm:px-3"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export Backup</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 border border-border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary hover:border-ink hover:text-ink sm:px-3"
            >
              <span>Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign Out"
              className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary hover:border-ink hover:text-ink sm:px-3"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast ? (
        <div className="fixed bottom-6 right-6 z-50 border border-ink bg-ink px-5 py-3 text-xs font-medium text-bg shadow-lg">
          {toast}
        </div>
      ) : null}

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="border-b border-border bg-surface/40 px-4 py-4 lg:col-span-2 lg:min-h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r lg:px-5 lg:py-8">
          <nav
            aria-label="CMS Navigation"
            className="flex gap-1.5 overflow-x-auto lg:flex-col"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSection(tab.id);
                    setEditingProject(null);
                    setEditingService(null);
                    setEditingArticle(null);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2.5 px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "bg-ink font-medium text-bg"
                      : "text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 hidden border-t border-border pt-6 lg:block">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span>Security Active</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Zod input validation &amp; Supabase RLS schema ready. See{" "}
              <code className="font-mono text-ink">docs/DATABASE_CMS.md</code>.
            </p>
          </div>
        </aside>

        {/* Main Workspace Content */}
        <main className="p-5 sm:p-8 lg:col-span-10 lg:p-10">
          {mode === "local" ? (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface-elevated px-5 py-4 text-xs text-ink-secondary">
              <div>
                <span className="font-mono uppercase tracking-[0.08em] text-ink">
                  LOCAL CMS AKTIF (TANPA SETUP):
                </span>{" "}
                Semua perubahan yang Anda klik <strong>Save</strong> di sini
                langsung tersimpan permanen ke{" "}
                <code className="font-mono text-ink">data/cms-content.json</code>{" "}
                dan gambar tersimpan di{" "}
                <code className="font-mono text-ink">public/images/uploads/</code>.
                Setelah selesai mengedit, klik ganda{" "}
                <code className="font-mono text-ink">PUBLISH-TO-ONLINE.bat</code>{" "}
                untuk menayangkan perubahan ke{" "}
                <strong className="text-ink">website-wtk.vercel.app</strong>.
              </div>
            </div>
          ) : null}

          {/* 1. OVERVIEW */}
          {section === "overview" ? (
            <div className="space-y-10">
              <div>
                <p className="text-meta text-ink-muted">01 / DASHBOARD OVERVIEW</p>
                <h1 className="mt-2 text-editorial-h2 text-ink">
                  Studio Content Overview
                </h1>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="border border-border bg-surface-elevated p-5">
                  <p className="text-meta text-ink-muted">Portfolio</p>
                  <p className="mt-3 text-3xl font-medium text-ink">
                    {projects.length}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {publishedProjects} Published • {draftProjects} Draft
                  </p>
                </div>
                <div className="border border-border bg-surface-elevated p-5">
                  <p className="text-meta text-ink-muted">Services</p>
                  <p className="mt-3 text-3xl font-medium text-ink">
                    {services.length}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    Active Disciplines
                  </p>
                </div>
                <div className="border border-border bg-surface-elevated p-5">
                  <p className="text-meta text-ink-muted">Journal</p>
                  <p className="mt-3 text-3xl font-medium text-ink">
                    {journal.length}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {publishedJournal} Published
                  </p>
                </div>
                <div className="border border-border bg-surface-elevated p-5">
                  <p className="text-meta text-ink-muted">Media &amp; Leads</p>
                  <p className="mt-3 text-3xl font-medium text-ink">
                    {media.length} / {inquiries.length}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    Images / Inquiries
                  </p>
                </div>
              </div>

              {/* Recent Inquiries */}
              <div className="border border-border bg-surface-elevated p-6">
                <p className="text-meta text-ink-muted">Recent Project Inquiries</p>
                <div className="mt-4 divide-y divide-border">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {inq.fullName}{" "}
                          <span className="font-normal text-ink-muted">
                            — {inq.company || inq.email}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-ink-secondary">
                          {inq.projectBrief}
                        </p>
                      </div>
                      <span className="w-fit border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink">
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* 2. PORTFOLIO & PROJECT DETAIL */}
          {section === "portfolio" ? (
            editingProject ? (
              <ProjectDetailEditor
                project={editingProject}
                saving={saving}
                onSave={saveProject}
                onCancel={() => setEditingProject(null)}
              />
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-meta text-ink-muted">
                      02 / MANAGE PORTFOLIO
                    </p>
                    <h1 className="mt-2 text-editorial-h2 text-ink">
                      Portfolio &amp; Case Studies
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingProject(createBlankProject())}
                    className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-bg hover:bg-transparent hover:text-ink"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Project</span>
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPortfolioFilter(cat)}
                        className={`px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] ${
                          portfolioFilter === cat
                            ? "bg-ink text-bg"
                            : "text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <select
                    aria-label="Filter by publish status"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as "all" | PublishStatus)
                    }
                    className="border border-border bg-surface-elevated px-3 py-1.5 font-mono text-[11px] uppercase"
                  >
                    <option value="all">All Status</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                {/* Portfolio Table */}
                <div className="divide-y divide-border border border-border bg-surface-elevated">
                  {filteredPortfolio.map((project) => (
                    <div
                      key={project.id}
                      className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-surface">
                          <Image
                            src={project.coverImageUrl}
                            alt={project.coverAlt || project.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-medium text-ink">
                              {project.title}
                            </h3>
                            {project.featured ? (
                              <span className="border border-border px-1.5 py-0.5 font-mono text-[9px] uppercase text-ink-muted">
                                Featured
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 font-mono text-[11px] uppercase text-ink-muted">
                            {project.category} • {project.year} •{" "}
                            {project.clientName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleProjectStatus(project)}
                          className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${
                            project.status === "published"
                              ? "border-success/40 bg-success/10 text-success"
                              : "border-border bg-surface text-ink-muted"
                          }`}
                        >
                          {project.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProject(project)}
                          className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-xs text-ink hover:border-ink"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Edit Detail</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          aria-label={`Delete ${project.title}`}
                          className="inline-flex items-center justify-center border border-border p-1.5 text-ink-muted hover:border-error hover:text-error"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : null}

          {/* 3. SERVICES */}
          {section === "services" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-meta text-ink-muted">03 / MANAGE SERVICES</p>
                  <h1 className="mt-2 text-editorial-h2 text-ink">
                    Studio Services &amp; Deliverables
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      id: `demo-svc-${Date.now()}`,
                      indexCode: String(services.length + 1).padStart(2, "0"),
                      sortOrder: services.length + 1,
                      title: "",
                      summary: "",
                      deliverables: [],
                      status: "draft",
                    })
                  }
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-bg"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Service</span>
                </button>
              </div>

              {editingService ? (
                <form
                  onSubmit={saveService}
                  className="space-y-4 border border-border bg-surface-elevated p-6"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <input
                      type="text"
                      required
                      placeholder="Service Title"
                      value={editingService.title}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          title: e.target.value,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 text-sm md:col-span-2"
                    />
                    <select
                      value={editingService.status}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 font-mono text-xs uppercase"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Service summary..."
                    value={editingService.summary}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        summary: e.target.value,
                      })
                    }
                    className="w-full border border-border bg-bg p-3 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Deliverables (comma-separated)"
                    value={editingService.deliverables.join(", ")}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        deliverables: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full border border-border bg-bg px-3 py-2 text-sm"
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="border border-ink bg-ink px-5 py-2 text-xs uppercase text-bg"
                    >
                      Save Service
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="border border-border px-4 py-2 text-xs uppercase text-ink-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="divide-y divide-border border border-border bg-surface-elevated">
                {services.map((svc) => (
                  <div
                    key={svc.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {svc.indexCode}
                      </p>
                      <h3 className="text-base font-medium text-ink">
                        {svc.title}
                      </h3>
                      <p className="mt-1 text-xs text-ink-secondary">
                        {svc.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`border px-2.5 py-1 font-mono text-[10px] uppercase ${
                          svc.status === "published"
                            ? "border-success/40 bg-success/10 text-success"
                            : "border-border bg-surface text-ink-muted"
                        }`}
                      >
                        {svc.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingService(svc)}
                        className="border border-border px-3 py-1.5 text-xs hover:border-ink"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 4. JOURNAL / ARTICLES */}
          {section === "journal" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-meta text-ink-muted">
                    04 / MANAGE JOURNAL
                  </p>
                  <h1 className="mt-2 text-editorial-h2 text-ink">
                    Articles &amp; Editorial Insights
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingArticle({
                      id: `demo-jrn-${Date.now()}`,
                      slug: `article-${journal.length + 1}`,
                      indexCode: String(journal.length + 1).padStart(2, "0"),
                      category: "Brand Systems",
                      publishedLabel: "2026",
                      readTime: "4 min read",
                      title: "",
                      excerpt: "",
                      body: [""],
                      coverImageUrl: "/images/journal-01.jpg",
                      coverAlt: "",
                      seoTitle: "",
                      seoDescription: "",
                      seoOgImage: "",
                      status: "draft",
                    })
                  }
                  className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-bg"
                >
                  <Plus className="h-4 w-4" />
                  <span>New Article</span>
                </button>
              </div>

              {editingArticle ? (
                <form
                  onSubmit={saveArticle}
                  className="space-y-4 border border-border bg-surface-elevated p-6"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <input
                      type="text"
                      required
                      placeholder="Article Title"
                      value={editingArticle.title}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          title: e.target.value,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 text-sm md:col-span-2"
                    />
                    <select
                      value={editingArticle.status}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 font-mono text-xs uppercase"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <input
                      type="text"
                      required
                      placeholder="slug-url"
                      value={editingArticle.slug}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 font-mono text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Category"
                      value={editingArticle.category}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          category: e.target.value,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Cover Image URL"
                      value={editingArticle.coverImageUrl}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          coverImageUrl: e.target.value,
                        })
                      }
                      className="border border-border bg-bg px-3 py-2 font-mono text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Short excerpt..."
                    value={editingArticle.excerpt}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        excerpt: e.target.value,
                      })
                    }
                    className="w-full border border-border bg-bg p-3 text-sm"
                  />
                  <textarea
                    rows={5}
                    required
                    placeholder="Article body (separate paragraphs with a blank line)..."
                    value={editingArticle.body.join("\n\n")}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        body: e.target.value
                          .split(/\n{2,}/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full border border-border bg-bg p-3 text-sm"
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="border border-ink bg-ink px-5 py-2 text-xs uppercase text-bg"
                    >
                      Save Article
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingArticle(null)}
                      className="border border-border px-4 py-2 text-xs uppercase text-ink-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="divide-y divide-border border border-border bg-surface-elevated">
                {journal.map((art) => (
                  <div
                    key={art.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase text-ink-muted">
                        {art.category} • {art.readTime}
                      </p>
                      <h3 className="mt-1 text-base font-medium text-ink">
                        {art.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`border px-2.5 py-1 font-mono text-[10px] uppercase ${
                          art.status === "published"
                            ? "border-success/40 bg-success/10 text-success"
                            : "border-border bg-surface text-ink-muted"
                        }`}
                      >
                        {art.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingArticle(art)}
                        className="border border-border px-3 py-1.5 text-xs hover:border-ink"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 5. MANAGE IMAGES (SUPABASE STORAGE) */}
          {section === "media" ? (
            <div className="space-y-6">
              <div>
                <p className="text-meta text-ink-muted">
                  05 / MANAGE IMAGES (SUPABASE STORAGE: WTK-MEDIA)
                </p>
                <h1 className="mt-2 text-editorial-h2 text-ink">
                  Media Library
                </h1>
              </div>

              <div className="flex flex-wrap items-end gap-4 border border-border bg-surface-elevated p-5">
                <div className="flex-1 min-w-[220px]">
                  <label className="text-meta block text-ink-muted">
                    Alt Text for Next Upload
                  </label>
                  <input
                    type="text"
                    value={uploadAlt}
                    onChange={(e) => setUploadAlt(e.target.value)}
                    placeholder="Describe the image for accessibility & SEO..."
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2 text-sm"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-bg hover:bg-transparent hover:text-ink">
                  <Upload className="h-4 w-4" />
                  <span>Upload Image (Max 5MB)</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleMediaUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {media.map((asset) => (
                  <div
                    key={asset.id}
                    className="border border-border bg-surface-elevated"
                  >
                    <div className="relative aspect-[4/3] w-full bg-surface">
                      <Image
                        src={asset.publicUrl}
                        alt={asset.altText || asset.fileName}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="truncate font-mono text-xs text-ink">
                        {asset.fileName}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-ink-muted">
                        {asset.altText || "No alt text"}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                        <button
                          type="button"
                          onClick={() => copyMediaUrl(asset.publicUrl)}
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-ink-secondary hover:text-ink"
                        >
                          {copiedUrl === asset.publicUrl ? (
                            <>
                              <Check className="h-3 w-3 text-success" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy URL</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMedia(asset)}
                          aria-label={`Delete ${asset.fileName}`}
                          className="text-ink-muted hover:text-error"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 6. CONTACT INFORMATION */}
          {section === "contact" ? (
            <form onSubmit={saveSettings} className="max-w-3xl space-y-6">
              <div>
                <p className="text-meta text-ink-muted">
                  06 / MANAGE CONTACT INFORMATION
                </p>
                <h1 className="mt-2 text-editorial-h2 text-ink">
                  Studio Identity &amp; Contact Details
                </h1>
              </div>

              <div className="grid grid-cols-1 gap-5 border border-border bg-surface-elevated p-6 sm:grid-cols-2">
                <div>
                  <label className="text-meta block text-ink-muted">
                    Legal Entity Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.legalName}
                    onChange={(e) =>
                      setSettings({ ...settings, legalName: e.target.value })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">
                    Short Name / Monogram
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.shortName}
                    onChange={(e) =>
                      setSettings({ ...settings, shortName: e.target.value })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">
                    Business Email
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.email}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-meta block text-ink-muted">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-meta block text-ink-muted">
                    Studio Address
                  </label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-meta block text-ink-muted">
                    Operating Hours
                  </label>
                  <input
                    type="text"
                    value={settings.operatingHours}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        operatingHours: e.target.value,
                      })
                    }
                    className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="border border-ink bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg hover:bg-transparent hover:text-ink"
              >
                {saving ? "Saving..." : "Save Contact Information"}
              </button>
            </form>
          ) : null}

          {/* 7. SEO METADATA MANAGEMENT */}
          {section === "seo" ? (
            <div className="space-y-8">
              <form onSubmit={saveSettings} className="max-w-3xl space-y-6">
                <div>
                  <p className="text-meta text-ink-muted">
                    07 / SEO METADATA MANAGEMENT
                  </p>
                  <h1 className="mt-2 text-editorial-h2 text-ink">
                    Global &amp; Page SEO Settings
                  </h1>
                </div>

                <div className="space-y-5 border border-border bg-surface-elevated p-6">
                  <div>
                    <label className="text-meta block text-ink-muted">
                      Default Site Title
                    </label>
                    <input
                      type="text"
                      required
                      value={settings.seoSiteTitle}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seoSiteTitle: e.target.value,
                        })
                      }
                      className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="text-meta block text-ink-muted">
                        Title Template
                      </label>
                      <input
                        type="text"
                        required
                        value={settings.seoTitleTemplate}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            seoTitleTemplate: e.target.value,
                          })
                        }
                        className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-meta block text-ink-muted">
                        Canonical Domain URL
                      </label>
                      <input
                        type="text"
                        value={settings.canonicalUrl}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            canonicalUrl: e.target.value,
                          })
                        }
                        className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">
                      Default Meta Description
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={settings.seoDefaultDescription}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seoDefaultDescription: e.target.value,
                        })
                      }
                      className="mt-2 w-full border border-border bg-bg p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-meta block text-ink-muted">
                      Default Open Graph Image URL
                    </label>
                    <input
                      type="text"
                      value={settings.seoDefaultOgImage}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seoDefaultOgImage: e.target.value,
                        })
                      }
                      className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="border border-ink bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-bg hover:bg-transparent hover:text-ink"
                >
                  {saving ? "Saving..." : "Save Global SEO"}
                </button>
              </form>

              {/* Per-Page SEO Audit Summary */}
              <div className="border border-border bg-surface-elevated p-6">
                <p className="text-meta text-ink-muted">
                  Case Study SEO Completeness
                </p>
                <div className="mt-4 divide-y divide-border">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                    >
                      <span className="font-medium text-ink">
                        /work/{p.slug}
                      </span>
                      <span className="text-ink-secondary">
                        {p.seoTitle || p.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSection("portfolio");
                          setEditingProject(p);
                        }}
                        className="font-mono text-[10px] uppercase text-ink underline underline-offset-4"
                      >
                        Edit SEO
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
