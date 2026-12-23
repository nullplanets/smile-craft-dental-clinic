import mongoose from "mongoose";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { deleteImageFromCloudinary } from "@/lib/services/cloudinary";
import { slugify } from "@/lib/utils";
import { doctorSchema } from "@/lib/validations";
import { Doctor } from "@/models/Doctor";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid doctor ID." }, { status: 400 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = doctorSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid doctor data." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Doctor.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Doctor not found." }, { status: 404 });
    }

    const oldPublicId = existing.imagePublicId;
    if (parsed.data.slug) {
      const nextSlug = slugify(parsed.data.slug);
      const conflict = await Doctor.exists({ _id: { $ne: id }, slug: nextSlug });
      if (conflict) {
        return NextResponse.json(
          { error: `Slug "${nextSlug}" is already in use.` },
          { status: 409 }
        );
      }
      existing.slug = nextSlug;
    }

    Object.assign(existing, { ...parsed.data, slug: existing.slug });
    await existing.save();

    if (
      oldPublicId &&
      parsed.data.imagePublicId !== undefined &&
      parsed.data.imagePublicId !== oldPublicId
    ) {
      await deleteImageFromCloudinary(oldPublicId);
    }

    revalidateTag("doctors", "max");
    return NextResponse.json({ success: true, doctor: existing });
  } catch (err) {
    console.error("[API admin/doctors/[id] PATCH] Error:", err);
    return NextResponse.json(
      { error: "Failed to update doctor." },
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
    return NextResponse.json({ error: "Invalid doctor ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Doctor.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Doctor not found." }, { status: 404 });
    }
    if (deleted.imagePublicId) {
      await deleteImageFromCloudinary(deleted.imagePublicId);
    }
    revalidateTag("doctors", "max");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[API admin/doctors/[id] DELETE] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete doctor." },
      { status: 500 }
    );
  }
}
