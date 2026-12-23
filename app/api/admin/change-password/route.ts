import { NextResponse } from "next/server";
import { hashPassword, requireAdmin, verifyPassword } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { changePasswordSchema } from "@/lib/validations";
import { Admin } from "@/models/Admin";

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid password input." },
        { status: 400 }
      );
    }

    await connectDB();
    const admin = await Admin.findById(auth.session.sub);
    if (!admin) {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }

    const matches = await verifyPassword(
      parsed.data.currentPassword,
      admin.passwordHash
    );
    if (!matches) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    admin.passwordHash = await hashPassword(parsed.data.newPassword);
    await admin.save();

    return NextResponse.json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (err) {
    console.error("[API admin/change-password] Error:", err);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 }
    );
  }
}
