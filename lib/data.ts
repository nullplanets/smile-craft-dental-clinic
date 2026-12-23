import { cacheLife, cacheTag } from "next/cache";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { ensureInitialDataSeeded } from "@/lib/seed";
import {
  DEFAULT_DOCTORS,
  DEFAULT_SETTINGS,
  DEFAULT_TREATMENTS,
} from "@/lib/defaults";
import { Doctor } from "@/models/Doctor";
import { Gallery } from "@/models/Gallery";
import { Treatment } from "@/models/Treatment";
import { WebsiteSettings } from "@/models/WebsiteSettings";
import type {
  DoctorDTO,
  GalleryItemDTO,
  TreatmentDTO,
  WebsiteSettingsDTO,
} from "@/types";

function serializeDoc<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function getPublicSettings(): Promise<WebsiteSettingsDTO> {
  "use cache";
  cacheLife("minutes");
  cacheTag("settings");

  if (!isMongoConfigured()) {
    return DEFAULT_SETTINGS;
  }

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const doc = await WebsiteSettings.findOne({ key: "default" }).lean();
    if (!doc) return DEFAULT_SETTINGS;

    const plain = serializeDoc<Partial<WebsiteSettingsDTO>>(doc);
    return {
      ...DEFAULT_SETTINGS,
      ...plain,
      socialLinks: {
        ...DEFAULT_SETTINGS.socialLinks,
        ...(plain.socialLinks ?? {}),
      },
      hero: { ...DEFAULT_SETTINGS.hero, ...(plain.hero ?? {}) },
      about: { ...DEFAULT_SETTINGS.about, ...(plain.about ?? {}) },
      whyChooseUs: {
        ...DEFAULT_SETTINGS.whyChooseUs,
        ...(plain.whyChooseUs ?? {}),
      },
      cta: { ...DEFAULT_SETTINGS.cta, ...(plain.cta ?? {}) },
      footer: { ...DEFAULT_SETTINGS.footer, ...(plain.footer ?? {}) },
      seo: { ...DEFAULT_SETTINGS.seo, ...(plain.seo ?? {}) },
      appointmentSlots: {
        ...DEFAULT_SETTINGS.appointmentSlots,
        ...(plain.appointmentSlots ?? {}),
      },
      notifications: {
        ...DEFAULT_SETTINGS.notifications,
        ...(plain.notifications ?? {}),
      },
    };
  } catch (err) {
    console.error("[Data] Failed to load settings from MongoDB:", err);
    return DEFAULT_SETTINGS;
  }
}

export async function getPublicTreatments(): Promise<TreatmentDTO[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("treatments");

  if (!isMongoConfigured()) {
    return DEFAULT_TREATMENTS.map((t, i) => ({
      ...t,
      _id: `default-treatment-${i + 1}`,
    }));
  }

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const docs = await Treatment.find({ isActive: true })
      .sort({ order: 1, title: 1 })
      .lean();
    return serializeDoc<TreatmentDTO[]>(docs);
  } catch (err) {
    console.error("[Data] Failed to load treatments from MongoDB:", err);
    return DEFAULT_TREATMENTS.map((t, i) => ({
      ...t,
      _id: `default-treatment-${i + 1}`,
    }));
  }
}

export async function getPublicTreatmentBySlug(
  slug: string
): Promise<TreatmentDTO | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("treatments", `treatment:${slug}`);

  if (!isMongoConfigured()) {
    const idx = DEFAULT_TREATMENTS.findIndex((t) => t.slug === slug);
    if (idx === -1) return null;
    return {
      ...DEFAULT_TREATMENTS[idx],
      _id: `default-treatment-${idx + 1}`,
    };
  }

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const doc = await Treatment.findOne({ slug, isActive: true }).lean();
    if (!doc) return null;
    return serializeDoc<TreatmentDTO>(doc);
  } catch (err) {
    console.error("[Data] Failed to load treatment:", slug, err);
    return null;
  }
}

export async function getPublicDoctors(): Promise<DoctorDTO[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("doctors");

  if (!isMongoConfigured()) {
    return DEFAULT_DOCTORS.map((d, i) => ({
      ...d,
      _id: `default-doctor-${i + 1}`,
    }));
  }

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const docs = await Doctor.find({ isActive: true })
      .sort({ order: 1, name: 1 })
      .lean();
    return serializeDoc<DoctorDTO[]>(docs);
  } catch (err) {
    console.error("[Data] Failed to load doctors from MongoDB:", err);
    return DEFAULT_DOCTORS.map((d, i) => ({
      ...d,
      _id: `default-doctor-${i + 1}`,
    }));
  }
}

export async function getPublicGallery(): Promise<GalleryItemDTO[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("gallery");

  if (!isMongoConfigured()) {
    return [];
  }

  try {
    await connectDB();
    const docs = await Gallery.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return serializeDoc<GalleryItemDTO[]>(docs);
  } catch (err) {
    console.error("[Data] Failed to load gallery from MongoDB:", err);
    return [];
  }
}
