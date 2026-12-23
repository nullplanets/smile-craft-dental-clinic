import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { ensureInitialDataSeeded } from "@/lib/seed";
import {
  setAdminCookie,
  signAdminToken,
  verifyPassword,
} from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { adminLoginSchema } from "@/lib/validations";
import { Admin } from "@/models/Admin";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit("admin-login", ip, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database is not configured. Set MONGODB_URI and JWT_SECRET in your environment variables to enable admin login.",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    await ensureInitialDataSeeded();
    await connectDB();

    const admin = await Admin.findOne({
      email: parsed.data.email.toLowerCase(),
    });
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = await signAdminToken({
      sub: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: "admin",
    });

    const response = NextResponse.json({
      success: true,
      admin: {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
    setAdminCookie(response, token);
    return response;
  } catch (err) {
    console.error("[API auth/login] Error:", err);
    return NextResponse.json(
      { error: "Authentication error. Please verify server environment configuration." },
      { status: 500 }
    );
  }
}
