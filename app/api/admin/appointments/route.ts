import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Appointment } from "@/models/Appointment";

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const date = searchParams.get("date")?.trim() || "";
    const treatment = searchParams.get("treatment")?.trim() || "";
    const doctor = searchParams.get("doctor")?.trim() || "";

    const query: Record<string, unknown> = {};
    if (status && status !== "All") query.status = status;
    if (date) query.appointmentDate = date;
    if (treatment && treatment !== "All") query.treatment = treatment;
    if (doctor && doctor !== "All") {
      if (doctor === "No preference") {
        query.$or = [{ doctor: "" }, { doctor: { $exists: false } }];
      } else {
        query.doctor = doctor;
      }
    }
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(escaped, "i");
      const searchCond = [
        { appointmentId: rx },
        { patientName: rx },
        { phone: rx },
        { email: rx },
        { treatment: rx },
      ];
      if (query.$or) {
        query.$and = [{ $or: query.$or }, { $or: searchCond }];
        delete query.$or;
      } else {
        query.$or = searchCond;
      }
    }

    const appointments = await Appointment.find(query)
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    return NextResponse.json({ appointments });
  } catch (err) {
    console.error("[API admin/appointments GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch appointments." },
      { status: 500 }
    );
  }
}
