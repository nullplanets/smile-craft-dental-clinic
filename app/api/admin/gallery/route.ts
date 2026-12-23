import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { gallerySchema } from "@/lib/validations";
import { Gallery } from "@/models/Gallery";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const items = await Gallery.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ items });
  } catch (err) {
    console.error("[API admin/gallery GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load gallery." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = gallerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid gallery item." },
        { status: 400 }
      );
    }

    await connectDB();
    const item = await Gallery.create(parsed.data);
    revalidateTag("gallery", "max");
    return NextResponse.json({ success: true, item }, { status: 201 });
  } catch (err) {
    console.error("[API admin/gallery POST] Error:", err);
    return NextResponse.json(
      { error: "Failed to save gallery image." },
      { status: 500 }
    );
  }
}
