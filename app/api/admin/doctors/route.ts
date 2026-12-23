import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ensureInitialDataSeeded } from "@/lib/seed";
import { slugify } from "@/lib/utils";
import { doctorSchema } from "@/lib/validations";
import { Doctor } from "@/models/Doctor";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const doctors = await Doctor.find().sort({ order: 1, name: 1 }).lean();
    return NextResponse.json({ doctors });
  } catch (err) {
    console.error("[API admin/doctors GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load doctors." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = doctorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid doctor data." },
        { status: 400 }
      );
    }

    await connectDB();
    const slug = slugify(parsed.data.slug || parsed.data.name);
    const existing = await Doctor.exists({ slug });
    if (existing) {
      return NextResponse.json(
        { error: `A doctor with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const doctor = await Doctor.create({ ...parsed.data, slug });
    revalidateTag("doctors", "max");
    return NextResponse.json({ success: true, doctor }, { status: 201 });
  } catch (err) {
    console.error("[API admin/doctors POST] Error:", err);
    return NextResponse.json(
      { error: "Failed to create doctor." },
      { status: 500 }
    );
  }
}
