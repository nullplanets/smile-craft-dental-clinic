"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { getInitials, slugify } from "@/lib/utils";
import type { DoctorDTO } from "@/types";

type DoctorDraft = Omit<DoctorDTO, "_id" | "createdAt" | "updatedAt"> & {
  _id?: string;
};

const EMPTY_DRAFT: DoctorDraft = {
  name: "",
  slug: "",
  qualification: "",
  specialisation: "",
  bio: "",
  imageUrl: "",
  imagePublicId: "",
  order: 1,
  isActive: true,
};

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState<DoctorDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<DoctorDraft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/doctors");
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to load doctors.");
      setDoctors(json.doctors || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/doctors")
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Failed to load doctors.");
        return json;
      })
      .then((json) => {
        if (active) setDoctors(json.doctors || []);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Error loading doctors.");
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
    try {
      const isNew = !editing._id;
      const res = await fetch(
        isNew ? "/api/admin/doctors" : `/api/admin/doctors/${editing._id}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...editing,
            slug: editing.slug?.trim() || slugify(editing.name),
          }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to save doctor.");
        return;
      }
      setEditing(null);
      showToast(isNew ? "Doctor added." : "Doctor updated.");
      load();
    } catch {
      setError("Network error while saving doctor.");
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= doctors.length) return;
    const a = doctors[idx];
    const b = doctors[swapIdx];
    await Promise.all([
      fetch(`/api/admin/doctors/${a._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: b.order }),
      }),
      fetch(`/api/admin/doctors/${b._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: a.order }),
      }),
    ]);
    load();
  };

  const handleToggle = async (d: DoctorDTO) => {
    await fetch(`/api/admin/doctors/${d._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !d.isActive }),
    });
    load();
  };

  const handleDelete = async (d: DoctorDTO) => {
    if (!confirm(`Delete profile for ${d.name}?`)) return;
    const res = await fetch(`/api/admin/doctors/${d._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast(`Deleted ${d.name}.`);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
            Doctors Management
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Manage doctor photographs, qualifications, specialisations, and bios.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_DRAFT, order: doctors.length + 1 })}
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Doctor</span>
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {loading ? (
          <div className="col-span-full flex h-48 items-center justify-center gap-2 text-sm text-brand-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
            <span>Loading doctors...</span>
          </div>
        ) : (
          doctors.map((d, idx) => (
            <div
              key={d._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#dfecef] bg-white shadow-card"
            >
              <div className="flex items-start gap-4 p-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-brand-teal-soft">
                  {d.imageUrl ? (
                    <Image
                      src={d.imageUrl}
                      alt={d.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="bg-brand-gradient flex h-full w-full items-center justify-center text-lg font-bold text-white">
                      {getInitials(d.name)}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold tracking-[-0.015em] text-foreground">
                    {d.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-green-deep">
                    {d.qualification}
                  </p>
                  <p className="text-xs text-brand-teal-deep mt-0.5">
                    {d.specialisation}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    className="rounded-lg border border-[#e3eef0] p-1 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === doctors.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    className="rounded-lg border border-[#e3eef0] p-1 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="flex-1 px-5 pb-4 text-xs leading-relaxed text-brand-muted">
                {d.bio}
              </p>

              <div className="flex items-center justify-between border-t border-[#eef5f6] bg-surface/50 px-5 py-3">
                <button
                  type="button"
                  onClick={() => handleToggle(d)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    d.isActive
                      ? "bg-brand-green-soft text-brand-green-deep"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {d.isActive ? "Active" : "Hidden"}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...d })}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#d6e5e8] bg-white px-3 py-1.5 text-xs font-semibold hover:bg-brand-teal-soft"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(d)}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f23]/55 p-4 backdrop-blur-xs"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[#eaf2f3] pb-4">
              <h2 className="text-2xl font-bold tracking-[-0.02em]">
                {editing._id ? `Edit ${editing.name}` : "Add Doctor Profile"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcebed]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <ImageUploadField
                label="Doctor Photograph"
                folder="smile-craft/doctors"
                imageUrl={editing.imageUrl}
                imagePublicId={editing.imagePublicId}
                onChange={({ imageUrl, imagePublicId }) =>
                  setEditing({ ...editing, imageUrl, imagePublicId })
                }
                helperText="Upload an authentic studio portrait of the doctor via Cloudinary."
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                    Qualification *
                  </label>
                  <input
                    type="text"
                    value={editing.qualification}
                    onChange={(e) =>
                      setEditing({ ...editing, qualification: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Specialisation *
                </label>
                <input
                  type="text"
                  value={editing.specialisation}
                  onChange={(e) =>
                    setEditing({ ...editing, specialisation: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Biography *
                </label>
                <textarea
                  rows={4}
                  value={editing.bio}
                  onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isActive}
                  onChange={(e) =>
                    setEditing({ ...editing, isActive: e.target.checked })
                  }
                  className="accent-brand-teal"
                />
                <span>Display on public website</span>
              </label>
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
                <span>Save Doctor</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
