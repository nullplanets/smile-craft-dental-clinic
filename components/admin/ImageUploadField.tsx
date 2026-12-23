"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  folder:
    | "smile-craft/gallery"
    | "smile-craft/treatments"
    | "smile-craft/doctors"
    | "smile-craft/site";
  imageUrl?: string;
  imagePublicId?: string;
  onChange: (value: { imageUrl: string; imagePublicId: string }) => void;
  helperText?: string;
}

export function ImageUploadField({
  label,
  folder,
  imageUrl,
  imagePublicId,
  onChange,
  helperText,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Upload failed. Verify Cloudinary settings.");
        return;
      }
      onChange({ imageUrl: data.url, imagePublicId: data.publicId || "" });
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
        {label}
      </label>

      {imageUrl ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative h-28 w-44 shrink-0 overflow-hidden rounded-xl border border-[#dcebed] bg-surface">
            <Image
              src={imageUrl}
              alt={label}
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#cee3e6] bg-white px-4 py-2 text-xs font-semibold text-brand-teal-deep hover:bg-brand-teal-soft"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" />
              )}
              <span>Replace Image</span>
            </button>
            <button
              type="button"
              onClick={() => onChange({ imageUrl: "", imagePublicId: "" })}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
            {imagePublicId && (
              <p className="w-full text-[11px] text-brand-muted truncate max-w-xs">
                Asset: {imagePublicId}
              </p>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-dashed border-[#bdd6da] bg-surface/70 px-5 py-6 text-sm font-medium text-brand-teal-dark transition-colors hover:border-brand-teal hover:bg-brand-teal-soft/50 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
              <span>Uploading to Cloudinary...</span>
            </>
          ) : (
            <>
              <ImagePlus className="h-4 w-4 text-brand-teal" />
              <span>Upload Image (JPG, PNG, WebP · max 8 MB)</span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />

      {helperText && <p className="text-xs text-brand-muted">{helperText}</p>}
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
