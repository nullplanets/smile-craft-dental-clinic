import mongoose from "mongoose";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { deleteImageFromCloudinary } from "@/lib/services/cloudinary";
import { gallerySchema } from "@/lib/validations";
import { Gallery } from "@/models/Gallery";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid gallery ID." }, { status: 400 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = gallerySchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid gallery update." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await Gallery.findByIdAndUpdate(id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    }
    revalidateTag("gallery", "max");
    return NextResponse.json({ success: true, item: updated });
  } catch (err) {
    console.error("[API admin/gallery/[id] PATCH] Error:", err);
    return NextResponse.json(
      { error: "Failed to update gallery item." },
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
    return NextResponse.json({ error: "Invalid gallery ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Gallery.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    }
    if (deleted.imagePublicId) {
      await deleteImageFromCloudinary(deleted.imagePublicId);
    }
    revalidateTag("gallery", "max");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[API admin/gallery/[id] DELETE] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete gallery item." },
      { status: 500 }
    );
  }
}
