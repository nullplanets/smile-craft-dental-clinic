"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryItemDTO } from "@/types";

export function GalleryGrid({
  items,
  previewLimit,
  showFilters = true,
}: {
  items: GalleryItemDTO[];
  previewLimit?: number;
  showFilters?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
  ];

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  const displayed = previewLimit ? filtered.slice(0, previewLimit) : filtered;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % displayed.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + displayed.length) % displayed.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, displayed.length]);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#cde1e4] bg-surface/80 px-6 py-16 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-teal shadow-sm ring-1 ring-[#dfecef]">
          <Camera className="h-6 w-6" />
        </span>
        <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
          Authentic Clinic Photographs Coming Soon
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-brand-muted">
          We publish only real photographs of Smile Craft Dental Clinic&apos;s
          interiors, reception, and treatment suites. Our team can upload clinic
          images directly through the admin dashboard.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-[#cde1e4] bg-white px-5 py-2.5 text-sm font-semibold text-brand-teal-deep transition-colors hover:bg-brand-teal-soft"
          >
            Visit Our Clinic in Kuzhalmannam
          </Link>
        </div>
      </div>
    );
  }

  const activeItem =
    lightboxIndex !== null ? displayed[lightboxIndex] : null;

  return (
    <div>
      {showFilters && categories.length > 1 && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                selectedCategory === cat
                  ? "bg-brand-gradient text-white shadow-sm"
                  : "border border-[#dce9ec] bg-white text-brand-charcoal hover:border-brand-teal hover:text-brand-teal-deep"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {displayed.map((item, idx) => (
          <button
            key={item._id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[22px] border border-[#dfecef] bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/35 hover:shadow-[0_22px_46px_-22px_rgba(8,82,92,0.28)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102428]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-teal-dark opacity-0 shadow-sm transition-all group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-teal-deep">
                {item.category}
              </p>
              <h3 className="mt-1 text-[15px] font-bold tracking-[-0.01em] text-foreground">
                {item.title}
              </h3>
              {item.description && (
                <p className="mt-1 text-xs leading-relaxed text-brand-muted line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1d21]/90 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {displayed.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + displayed.length) % displayed.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % displayed.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#102024]">
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-start justify-between gap-4 p-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-teal-deep">
                    {activeItem.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">
                    {activeItem.title}
                  </h3>
                  {activeItem.description && (
                    <p className="mt-1 text-sm text-brand-muted">
                      {activeItem.description}
                    </p>
                  )}
                </div>
                <span className="text-xs font-medium text-brand-muted tabular-nums">
                  {lightboxIndex + 1} / {displayed.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
