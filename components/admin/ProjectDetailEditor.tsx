"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/data/projects";
import type { CmsProject, PublishStatus } from "@/lib/cms/types";

interface ProjectDetailEditorProps {
  project: CmsProject;
  saving: boolean;
  onSave: (updated: CmsProject) => Promise<void>;
  onCancel: () => void;
}

const CATEGORIES = PROJECT_CATEGORIES.filter(
  (c): c is ProjectCategory => c !== "All"
);

export function ProjectDetailEditor({
  project,
  saving,
  onSave,
  onCancel,
}: ProjectDetailEditorProps) {
  const [form, setForm] = useState<CmsProject>(project);
  const [backgroundText, setBackgroundText] = useState(
    project.backgroundChallenge.join("\n\n")
  );
  const [strategyPointsText, setStrategyPointsText] = useState(
    project.creativeStrategy.points.join("\n")
  );
  const [deliverablesText, setDeliverablesText] = useState(
    project.deliverables.join(", ")
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const updated: CmsProject = {
      ...form,
      backgroundChallenge: backgroundText
        .split(/\n{2,}/)
        .map((s) => s.trim())
        .filter(Boolean),
      creativeStrategy: {
        headline: form.creativeStrategy.headline,
        points: strategyPointsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
      deliverables: deliverablesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    await onSave(updated);
  };

  const addGalleryFrame = () => {
    setForm((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          src: "/images/hero-studio.jpg",
          alt: "",
          caption: "",
          layout: "half",
        },
      ],
    }));
  };

  const updateGalleryFrame = (
    index: number,
    field: "src" | "alt" | "caption" | "layout",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeGalleryFrame = (index: number) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Editor Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 border border-border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary hover:border-ink hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </button>
          <div>
            <p className="text-meta text-ink-muted">Manage Project Detail</p>
            <h2 className="text-xl font-medium tracking-[-0.02em] text-ink">
              {form.title || "New Case Study"}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            aria-label="Project publish status"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as PublishStatus })
            }
            className="border border-border bg-surface-elevated px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink focus:border-ink focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-bg transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Project"}</span>
          </button>
        </div>
      </div>

      {/* 1. Core Metadata */}
      <div className="border border-border bg-surface-elevated p-6">
        <p className="text-meta text-ink-muted">01 / Core Project Metadata</p>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:col-span-2">
            <label className="text-meta block text-ink-muted">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) =>
                setForm({
                  ...form,
                  slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                })
              }
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              Client Name *
            </label>
            <input
              type="text"
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">Category *</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value as ProjectCategory,
                })
              }
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-meta block text-ink-muted">Year *</label>
            <input
              type="text"
              required
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">Sector</label>
            <input
              type="text"
              value={form.sector}
              onChange={(e) => setForm({ ...form, sector: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              Cover Image URL *
            </label>
            <input
              type="text"
              required
              value={form.coverImageUrl}
              onChange={(e) =>
                setForm({ ...form, coverImageUrl: e.target.value })
              }
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div className="flex items-end gap-6 pb-2">
            <label className="inline-flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
                className="h-4 w-4 accent-ink"
              />
              <span>Featured on Homepage</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={form.isDemo}
                onChange={(e) => setForm({ ...form, isDemo: e.target.checked })}
                className="h-4 w-4 accent-ink"
              />
              <span>Mark as DEMO</span>
            </label>
          </div>
        </div>
      </div>

      {/* 2. Case Study Narrative */}
      <div className="border border-border bg-surface-elevated p-6">
        <p className="text-meta text-ink-muted">
          02 / Case Study Narrative (Overview, Challenge, Strategy, Outcome)
        </p>
        <div className="mt-5 space-y-5">
          <div>
            <label className="text-meta block text-ink-muted">
              Card Summary *
            </label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              Project Overview
            </label>
            <textarea
              rows={3}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              Background &amp; Challenge (separate paragraphs with a blank line)
            </label>
            <textarea
              rows={4}
              value={backgroundText}
              onChange={(e) => setBackgroundText(e.target.value)}
              className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="text-meta block text-ink-muted">
                Creative Strategy Headline
              </label>
              <input
                type="text"
                value={form.creativeStrategy.headline}
                onChange={(e) =>
                  setForm({
                    ...form,
                    creativeStrategy: {
                      ...form.creativeStrategy,
                      headline: e.target.value,
                    },
                  })
                }
                className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label className="text-meta block text-ink-muted">
                Deliverables (comma-separated)
              </label>
              <input
                type="text"
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-meta block text-ink-muted">
              Creative Strategy Points (one per line)
            </label>
            <textarea
              rows={3}
              value={strategyPointsText}
              onChange={(e) => setStrategyPointsText(e.target.value)}
              className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="text-meta block text-ink-muted">
                Visual Exploration Summary
              </label>
              <textarea
                rows={3}
                value={form.visualExploration.summary}
                onChange={(e) =>
                  setForm({
                    ...form,
                    visualExploration: {
                      ...form.visualExploration,
                      summary: e.target.value,
                    },
                  })
                }
                className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="text-meta block text-ink-muted">
                Final Outcome Summary
              </label>
              <textarea
                rows={3}
                value={form.finalOutcome.summary}
                onChange={(e) =>
                  setForm({
                    ...form,
                    finalOutcome: {
                      ...form.finalOutcome,
                      summary: e.target.value,
                    },
                  })
                }
                className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Gallery Frames */}
      <div className="border border-border bg-surface-elevated p-6">
        <div className="flex items-center justify-between">
          <p className="text-meta text-ink-muted">03 / Gallery Plates</p>
          <button
            type="button"
            onClick={addGalleryFrame}
            className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:border-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Frame</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {form.gallery.map((frame, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 border border-border bg-bg p-4 md:grid-cols-12"
            >
              <input
                type="text"
                placeholder="Image URL"
                value={frame.src}
                onChange={(e) => updateGalleryFrame(idx, "src", e.target.value)}
                className="border border-border bg-surface-elevated px-3 py-2 font-mono text-xs md:col-span-4"
              />
              <input
                type="text"
                placeholder="Caption"
                value={frame.caption}
                onChange={(e) =>
                  updateGalleryFrame(idx, "caption", e.target.value)
                }
                className="border border-border bg-surface-elevated px-3 py-2 text-xs md:col-span-5"
              />
              <select
                value={frame.layout}
                onChange={(e) =>
                  updateGalleryFrame(idx, "layout", e.target.value)
                }
                className="border border-border bg-surface-elevated px-3 py-2 font-mono text-xs md:col-span-2"
              >
                <option value="full">Full Width</option>
                <option value="half">Half (1/2)</option>
                <option value="wide">Wide (7/12)</option>
                <option value="narrow">Narrow (5/12)</option>
              </select>
              <button
                type="button"
                onClick={() => removeGalleryFrame(idx)}
                aria-label="Remove gallery frame"
                className="inline-flex items-center justify-center border border-border text-ink-muted hover:border-error hover:text-error md:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Per-Project SEO Metadata */}
      <div className="border border-border bg-surface-elevated p-6">
        <p className="text-meta text-ink-muted">04 / Case Study SEO Metadata</p>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="text-meta block text-ink-muted">SEO Title</label>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label className="text-meta block text-ink-muted">
              OG Image URL
            </label>
            <input
              type="text"
              value={form.seoOgImage}
              onChange={(e) => setForm({ ...form, seoOgImage: e.target.value })}
              className="mt-2 w-full border border-border bg-bg px-3.5 py-2.5 font-mono text-xs text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-meta block text-ink-muted">
              SEO Meta Description
            </label>
            <textarea
              rows={2}
              value={form.seoDescription}
              onChange={(e) =>
                setForm({ ...form, seoDescription: e.target.value })
              }
              className="mt-2 w-full border border-border bg-bg p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
