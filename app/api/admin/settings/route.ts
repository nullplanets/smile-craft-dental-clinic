import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import { ensureInitialDataSeeded } from "@/lib/seed";
import { isCloudinaryConfigured } from "@/lib/services/cloudinary";
import { isSmtpConfigured } from "@/lib/services/email";
import { isWhatsAppConfigured } from "@/lib/services/whatsapp";
import { WebsiteSettings } from "@/models/WebsiteSettings";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const settings = await WebsiteSettings.findOne({ key: "default" }).lean();
    return NextResponse.json({
      settings: settings ?? DEFAULT_SETTINGS,
      integrations: {
        mongodb: isMongoConfigured(),
        cloudinary: isCloudinaryConfigured(),
        smtp: isSmtpConfigured(),
        whatsapp: isWhatsAppConfigured(),
        clinicEmailConfigured: process.env.CLINIC_EMAIL || DEFAULT_SETTINGS.email,
      },
    });
  } catch (err) {
    console.error("[API admin/settings GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load website settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid settings payload." },
        { status: 400 }
      );
    }

    // Explicitly pick allowed non-secret fields to prevent mass assignment
    const allowedKeys = [
      "businessName",
      "tagline",
      "addressLines",
      "fullAddress",
      "phone",
      "whatsappNumber",
      "email",
      "workingHours",
      "googleBusinessUrl",
      "googleMapsEmbedUrl",
      "socialLinks",
      "hero",
      "about",
      "whyChooseUs",
      "cta",
      "footer",
      "seo",
      "appointmentSlots",
      "notifications",
    ] as const;

    const update: Record<string, unknown> = { key: "default" };
    for (const key of allowedKeys) {
      if (key in body) {
        update[key] = (body as Record<string, unknown>)[key];
      }
    }

    await connectDB();
    const settings = await WebsiteSettings.findOneAndUpdate(
      { key: "default" },
      { $set: update },
      { new: true, upsert: true, runValidators: false }
    ).lean();

    revalidateTag("settings", "max");
    return NextResponse.json({ success: true, settings });
  } catch (err) {
    console.error("[API admin/settings PUT] Error:", err);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
