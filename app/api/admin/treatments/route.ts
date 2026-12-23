import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ensureInitialDataSeeded } from "@/lib/seed";
import { slugify } from "@/lib/utils";
import { treatmentSchema } from "@/lib/validations";
import { Treatment } from "@/models/Treatment";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureInitialDataSeeded();
    await connectDB();
    const treatments = await Treatment.find()
      .sort({ order: 1, title: 1 })
      .lean();
    return NextResponse.json({ treatments });
  } catch (err) {
    console.error("[API admin/treatments GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load treatments." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = treatmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid treatment data." },
        { status: 400 }
      );
    }

    await connectDB();
    const slug = slugify(parsed.data.slug || parsed.data.title);
    const existing = await Treatment.exists({ slug });
    if (existing) {
      return NextResponse.json(
        { error: `A treatment with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const treatment = await Treatment.create({
      ...parsed.data,
      slug,
    });
    revalidateTag("treatments", "max");
    return NextResponse.json({ success: true, treatment }, { status: 201 });
  } catch (err) {
    console.error("[API admin/treatments POST] Error:", err);
    return NextResponse.json(
      { error: "Failed to create treatment." },
      { status: 500 }
    );
  }
}
