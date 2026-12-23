"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";
import type { GalleryItemDTO } from "@/types";

const CATEGORIES = [
  "Clinic Interior",
  "Reception",
  "Treatment Rooms",
  "Doctors",
  "Clinic Environment",
];

export default function AdminGalleryPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<GalleryItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [newCategory, setNewCategory] = useState("Clinic Interior");
  const [newTitlePrefix, setNewTitlePrefix] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery");
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to load gallery.");
      setItems(json.items || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading gallery.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/gallery")
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Failed to load gallery.");
        return json;
      })
      .then((json) => {
        if (active) setItems(json.items || []);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Error loading gallery.");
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
    setTimeout(() => setToast(null), 4000);
  };

  const handleMultiUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError(null);
    let successCount = 0;

    try {
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "smile-craft/gallery");

        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const uploadJson = await uploadRes.json().catch(() => ({}));
        if (!uploadRes.ok) {
          throw new Error(
            uploadJson.error || `Failed to upload ${file.name}.`
          );
        }

        const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const title = newTitlePrefix.trim()
          ? fileList.length > 1
            ? `${newTitlePrefix.trim()} ${i + 1}`
            : newTitlePrefix.trim()
          : baseName || `Clinic Photo ${items.length + i + 1}`;

        const saveRes = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description: newDescription.trim(),
            category: newCategory,
            imageUrl: uploadJson.url,
            imagePublicId: uploadJson.publicId || "",
            order: items.length + i + 1,
            isActive: true,
          }),
        });
        if (!saveRes.ok) {
          const saveJson = await saveRes.json().catch(() => ({}));
          throw new Error(saveJson.error || "Failed to save gallery record.");
        }
        successCount++;
      }

      setNewTitlePrefix("");
      setNewDescription("");
      showToast(`Uploaded ${successCount} image${successCount === 1 ? "" : "s"}.`);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleToggle = async (item: GalleryItemDTO) => {
    await fetch(`/api/admin/gallery/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !item.isActive }),
    });
    load();
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= items.length) return;
    const a = items[idx];
    const b = items[swapIdx];
    await Promise.all([
      fetch(`/api/admin/gallery/${a._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: b.order }),
      }),
      fetch(`/api/admin/gallery/${b._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: a.order }),
      }),
    ]);
    load();
  };

  const handleDelete = async (item: GalleryItemDTO) => {
    if (!confirm(`Delete "${item.title}" from the gallery?`)) return;
    const res = await fetch(`/api/admin/gallery/${item._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast(`Deleted "${item.title}".`);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
          Clinic Gallery Management
        </h1>
        <p className="mt-1 text-sm text-brand-muted">
          Upload authentic clinic photographs to Cloudinary and manage display
          order and visibility.
        </p>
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

      {/* Multi-Image Upload Panel */}
      <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
          <UploadCloud className="h-4 w-4 text-brand-teal" />
          <span>Upload Clinic Photographs</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
              Category
            </label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
              Title (Optional)
            </label>
            <input
              type="text"
              value={newTitlePrefix}
              onChange={(e) => setNewTitlePrefix(e.target.value)}
              placeholder="e.g. Reception Area"
              className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
              Description (Optional)
            </label>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Short caption..."
              className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-[#bdd6da] bg-surface/70 px-6 py-8 text-sm font-semibold text-brand-teal-dark transition-colors hover:border-brand-teal hover:bg-brand-teal-soft/50 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-brand-teal" />
              <span>Uploading images to Cloudinary...</span>
            </>
          ) : (
            <>
              <ImagePlus className="h-5 w-5 text-brand-teal" />
              <span>Select One or Multiple Clinic Images (JPG, PNG, WebP)</span>
            </>
          )}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => handleMultiUpload(e.target.files)}
        />
      </div>

      {/* Gallery Items */}
      {loading ? (
        <div className="flex h-48 items-center justify-center gap-2 text-sm text-brand-muted">
          <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
          <span>Loading gallery...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#cde1e4] bg-white p-12 text-center">
          <p className="text-sm font-medium text-brand-charcoal">
            No gallery photographs uploaded yet.
          </p>
          <p className="mt-1 text-xs text-brand-muted">
            Upload actual clinic interior, reception, and treatment suite photos
            above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={item._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#dfecef] bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] w-full bg-surface">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-teal-deep">
                  {item.category}
                </p>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs text-brand-muted">{item.description}</p>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-[#eef5f6] px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    item.isActive
                      ? "bg-brand-green-soft text-brand-green-deep"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {item.isActive ? "Visible" : "Hidden"}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    className="rounded-lg border border-[#e3eef0] p-1.5 disabled:opacity-30"
                    aria-label="Move earlier"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    className="rounded-lg border border-[#e3eef0] p-1.5 disabled:opacity-30"
                    aria-label="Move later"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                    aria-label="Delete image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
