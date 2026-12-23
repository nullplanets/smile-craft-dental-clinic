import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { getTodayIST } from "@/lib/utils";
import { Appointment } from "@/models/Appointment";
import { Doctor } from "@/models/Doctor";
import { Gallery } from "@/models/Gallery";
import { Treatment } from "@/models/Treatment";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const today = getTodayIST();

    const [
      statusCounts,
      recentAppointments,
      upcomingAppointments,
      treatmentBreakdown,
      treatmentsCount,
      doctorsCount,
      galleryCount,
    ] = await Promise.all([
      Appointment.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Appointment.find().sort({ createdAt: -1 }).limit(8).lean(),
      Appointment.find({
        appointmentDate: { $gte: today },
        status: { $in: ["Pending", "Confirmed"] },
      })
        .sort({ appointmentDate: 1, appointmentTime: 1 })
        .limit(8)
        .lean(),
      Appointment.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$treatment", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      Treatment.countDocuments({ isActive: true }),
      Doctor.countDocuments({ isActive: true }),
      Gallery.countDocuments({ isActive: true }),
    ]);

    const counts = {
      total: 0,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };

    for (const row of statusCounts) {
      counts.total += row.count;
      if (row._id === "Pending") counts.pending = row.count;
      if (row._id === "Confirmed") counts.confirmed = row.count;
      if (row._id === "Completed") counts.completed = row.count;
      if (row._id === "Cancelled") counts.cancelled = row.count;
    }

    return NextResponse.json({
      counts,
      contentCounts: {
        treatments: treatmentsCount,
        doctors: doctorsCount,
        gallery: galleryCount,
      },
      recentAppointments,
      upcomingAppointments,
      treatmentBreakdown: treatmentBreakdown.map((t) => ({
        treatment: t._id || "Unspecified",
        count: t.count,
      })),
    });
  } catch (err) {
    console.error("[API admin/dashboard] Error:", err);
    return NextResponse.json(
      { error: "Failed to load dashboard overview." },
      { status: 500 }
    );
  }
}
