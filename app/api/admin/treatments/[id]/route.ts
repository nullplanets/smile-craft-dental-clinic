import mongoose from "mongoose";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { deleteImageFromCloudinary } from "@/lib/services/cloudinary";
import { slugify } from "@/lib/utils";
import { treatmentSchema } from "@/lib/validations";
import { Treatment } from "@/models/Treatment";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid treatment ID." }, { status: 400 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = treatmentSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid treatment data." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Treatment.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Treatment not found." }, { status: 404 });
    }

    const oldSlug = existing.slug;
    const oldPublicId = existing.imagePublicId;

    if (parsed.data.slug) {
      const nextSlug = slugify(parsed.data.slug);
      const conflict = await Treatment.exists({ _id: { $ne: id }, slug: nextSlug });
      if (conflict) {
        return NextResponse.json(
          { error: `Slug "${nextSlug}" is already in use.` },
          { status: 409 }
        );
      }
      existing.slug = nextSlug;
    }

    Object.assign(existing, {
      ...parsed.data,
      slug: existing.slug,
    });
    await existing.save();

    if (
      oldPublicId &&
      parsed.data.imagePublicId !== undefined &&
      parsed.data.imagePublicId !== oldPublicId
    ) {
      await deleteImageFromCloudinary(oldPublicId);
    }

    revalidateTag("treatments", "max");
    revalidateTag(`treatment:${oldSlug}`, "max");
    revalidateTag(`treatment:${existing.slug}`, "max");

    return NextResponse.json({ success: true, treatment: existing });
  } catch (err) {
    console.error("[API admin/treatments/[id] PATCH] Error:", err);
    return NextResponse.json(
      { error: "Failed to update treatment." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid treatment ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Treatment.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Treatment not found." }, { status: 404 });
    }
    if (deleted.imagePublicId) {
      await deleteImageFromCloudinary(deleted.imagePublicId);
    }
    revalidateTag("treatments", "max");
    revalidateTag(`treatment:${deleted.slug}`, "max");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[API admin/treatments/[id] DELETE] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete treatment." },
      { status: 500 }
    );
  }
}
