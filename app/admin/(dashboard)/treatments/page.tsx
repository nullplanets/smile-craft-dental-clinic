"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { AVAILABLE_ICONS, DynamicIcon } from "@/components/ui/DynamicIcon";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { slugify } from "@/lib/utils";
import type { TreatmentDTO } from "@/types";

type TreatmentDraft = Omit<TreatmentDTO, "_id" | "createdAt" | "updatedAt"> & {
  _id?: string;
};

const EMPTY_DRAFT: TreatmentDraft = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  imageUrl: "",
  imagePublicId: "",
  icon: "Stethoscope",
  benefits: [],
  infoSections: [],
  faqs: [],
  seoTitle: "",
  seoDescription: "",
  order: 1,
  isActive: true,
};

export default function AdminTreatmentsPage() {
  const [treatments, setTreatments] = useState<TreatmentDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<TreatmentDraft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/treatments");
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to load treatments.");
      setTreatments(json.treatments || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading treatments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/treatments")
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Failed to load treatments.");
        return json;
      })
      .then((json) => {
        if (active) setTreatments(json.treatments || []);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Error loading treatments.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setError(null);
    const payload = {
      ...editing,
      slug: editing.slug?.trim() || slugify(editing.title),
      benefits: editing.benefits.filter((b) => b.trim()),
      infoSections: editing.infoSections.filter(
        (s) => s.heading.trim() && s.body.trim()
      ),
      faqs: editing.faqs.filter((f) => f.question.trim() && f.answer.trim()),
    };
    try {
      const isNew = !editing._id;
      const res = await fetch(
        isNew ? "/api/admin/treatments" : `/api/admin/treatments/${editing._id}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to save treatment.");
        return;
      }
      setEditing(null);
      showToast(isNew ? "Treatment added." : "Treatment updated.");
      load();
    } catch {
      setError("Network error while saving treatment.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (t: TreatmentDTO) => {
    await fetch(`/api/admin/treatments/${t._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !t.isActive }),
    });
    load();
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= treatments.length) return;
    const a = treatments[idx];
    const b = treatments[swapIdx];
    await Promise.all([
      fetch(`/api/admin/treatments/${a._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: b.order }),
      }),
      fetch(`/api/admin/treatments/${b._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: a.order }),
      }),
    ]);
    load();
  };

  const handleDelete = async (t: TreatmentDTO) => {
    if (!confirm(`Delete treatment "${t.title}"?`)) return;
    const res = await fetch(`/api/admin/treatments/${t._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast(`Deleted "${t.title}".`);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
            Treatments &amp; Services
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Add, edit, reorder, and publish dynamic dental treatment pages.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              ...EMPTY_DRAFT,
              order: treatments.length + 1,
            })
          }
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Treatment</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#cde5a6] bg-brand-green-soft px-4 py-3 text-xs font-semibold text-brand-green-deep">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="col-span-full flex h-48 items-center justify-center gap-2 text-sm text-brand-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
            <span>Loading treatments...</span>
          </div>
        ) : (
          treatments.map((t, idx) => (
            <div
              key={t._id}
              className="flex flex-col rounded-2xl border border-[#dfecef] bg-white p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                  <DynamicIcon name={t.icon} className="h-5 w-5" />
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Move up"
                    className="rounded-lg border border-[#e3eef0] p-1.5 text-brand-muted hover:bg-surface disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === treatments.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Move down"
                    className="rounded-lg border border-[#e3eef0] p-1.5 text-brand-muted hover:bg-surface disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="mt-4 text-base font-semibold text-foreground">
                {t.title}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-brand-teal-deep">
                /treatments/{t.slug}
              </p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-brand-muted line-clamp-3">
                {t.shortDescription}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#eef5f6] pt-3.5">
                <button
                  type="button"
                  onClick={() => handleToggleActive(t)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    t.isActive
                      ? "bg-brand-green-soft text-brand-green-deep"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {t.isActive ? "Active" : "Hidden"}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...t })}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#d6e5e8] px-2.5 py-1.5 text-xs font-semibold text-brand-charcoal hover:bg-brand-teal-soft"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t)}
                    className="rounded-lg border border-red-200 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100"
                    aria-label="Delete treatment"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f23]/55 p-4 backdrop-blur-xs"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#eaf2f3] pb-4">
              <h2 className="text-2xl font-bold tracking-[-0.02em]">
                {editing._id ? `Edit ${editing.title}` : "Add New Treatment"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcebed]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        title: e.target.value,
                        slug: editing._id ? editing.slug : slugify(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: slugify(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    Icon
                  </label>
                  <select
                    value={editing.icon}
                    onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                  >
                    {AVAILABLE_ICONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing.order}
                    onChange={(e) =>
                      setEditing({ ...editing, order: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.isActive}
                      onChange={(e) =>
                        setEditing({ ...editing, isActive: e.target.checked })
                      }
                      className="accent-brand-teal"
                    />
                    <span>Published on site</span>
                  </label>
                </div>
              </div>

              <ImageUploadField
                label="Featured Image (Optional)"
                folder="smile-craft/treatments"
                imageUrl={editing.imageUrl}
                imagePublicId={editing.imagePublicId}
                onChange={({ imageUrl, imagePublicId }) =>
                  setEditing({ ...editing, imageUrl, imagePublicId })
                }
              />

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Short Summary (Card) *
                </label>
                <textarea
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Full Description *
                </label>
                <textarea
                  rows={4}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>

              {/* Benefits */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-[0.08em]">
                    Benefits
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        benefits: [...editing.benefits, ""],
                      })
                    }
                    className="text-xs font-semibold text-brand-teal-deep"
                  >
                    + Add Benefit
                  </button>
                </div>
                <div className="space-y-2">
                  {editing.benefits.map((b, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        value={b}
                        onChange={(e) => {
                          const next = [...editing.benefits];
                          next[i] = e.target.value;
                          setEditing({ ...editing, benefits: next });
                        }}
                        className="flex-1 rounded-xl border border-[#d6e5e8] px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            benefits: editing.benefits.filter((_, j) => j !== i),
                          })
                        }
                        className="rounded-xl border border-red-200 px-2.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Sections */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-[0.08em]">
                    Information Sections
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        infoSections: [
                          ...editing.infoSections,
                          { heading: "", body: "" },
                        ],
                      })
                    }
                    className="text-xs font-semibold text-brand-teal-deep"
                  >
                    + Add Section
                  </button>
                </div>
                <div className="space-y-3">
                  {editing.infoSections.map((sec, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#e3eef0] bg-surface/60 p-3 space-y-2"
                    >
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Section heading"
                          value={sec.heading}
                          onChange={(e) => {
                            const next = [...editing.infoSections];
                            next[i] = { ...sec, heading: e.target.value };
                            setEditing({ ...editing, infoSections: next });
                          }}
                          className="flex-1 rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              infoSections: editing.infoSections.filter(
                                (_, j) => j !== i
                              ),
                            })
                          }
                          className="rounded-lg border border-red-200 bg-white px-2.5 text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Section details"
                        value={sec.body}
                        onChange={(e) => {
                          const next = [...editing.infoSections];
                          next[i] = { ...sec, body: e.target.value };
                          setEditing({ ...editing, infoSections: next });
                        }}
                        className="w-full rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-[0.08em]">
                    FAQs
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        faqs: [...editing.faqs, { question: "", answer: "" }],
                      })
                    }
                    className="text-xs font-semibold text-brand-teal-deep"
                  >
                    + Add FAQ
                  </button>
                </div>
                <div className="space-y-3">
                  {editing.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#e3eef0] bg-surface/60 p-3 space-y-2"
                    >
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Question"
                          value={faq.question}
                          onChange={(e) => {
                            const next = [...editing.faqs];
                            next[i] = { ...faq, question: e.target.value };
                            setEditing({ ...editing, faqs: next });
                          }}
                          className="flex-1 rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              faqs: editing.faqs.filter((_, j) => j !== i),
                            })
                          }
                          className="rounded-lg border border-red-200 bg-white px-2.5 text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Answer"
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...editing.faqs];
                          next[i] = { ...faq, answer: e.target.value };
                          setEditing({ ...editing, faqs: next });
                        }}
                        className="w-full rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* SEO */}
              <div className="grid grid-cols-1 gap-4 border-t border-[#eaf2f3] pt-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={editing.seoTitle || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, seoTitle: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    SEO Description
                  </label>
                  <input
                    type="text"
                    value={editing.seoDescription || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, seoDescription: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-[#eaf2f3] pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-[#d6e5e8] px-5 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="bg-brand-gradient inline-flex items-center gap-1.5 rounded-full px-6 py-2 text-xs font-semibold text-white disabled:opacity-60"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Save Treatment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
