import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { CLINIC_CONSTANTS } from "@/lib/defaults";
import { ensureInitialDataSeeded } from "@/lib/seed";
import { Appointment } from "@/models/Appointment";
import { WebsiteSettings } from "@/models/WebsiteSettings";
import { getTodayIST, isSundayDate } from "@/lib/utils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date")?.trim() || "";

  try {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { error: "Please provide a valid date in YYYY-MM-DD format." },
        { status: 400 }
      );
    }

    const isSunday = isSundayDate(date);
    const isPast = date < getTodayIST();

    let weekdaySlots = CLINIC_CONSTANTS.weekdaySlots;
    let sundaySlots = CLINIC_CONSTANTS.sundaySlots;
    let confirmedTimes: string[] = [];

    if (isMongoConfigured()) {
      await ensureInitialDataSeeded();
      await connectDB();
      const settings = await WebsiteSettings.findOne({ key: "default" })
        .select("appointmentSlots")
        .lean();
      if (settings?.appointmentSlots?.weekday?.length) {
        weekdaySlots = settings.appointmentSlots.weekday;
      }
      if (settings?.appointmentSlots?.sunday?.length) {
        sundaySlots = settings.appointmentSlots.sunday;
      }

      const booked = await Appointment.find({
        appointmentDate: date,
        status: "Confirmed",
      })
        .select("appointmentTime")
        .lean();
      confirmedTimes = booked.map((b) => b.appointmentTime);
    }

    const allSlots = isSunday ? sundaySlots : weekdaySlots;
    const confirmedSet = new Set(confirmedTimes);

    return NextResponse.json({
      date,
      isSunday,
      isPast,
      workingHours: isSunday ? "10:00 AM – 2:00 PM" : "9:30 AM – 7:00 PM",
      slots: allSlots.map((time) => ({
        time,
        available: !isPast && !confirmedSet.has(time),
        reason: isPast
          ? "past"
          : confirmedSet.has(time)
            ? "booked"
            : null,
      })),
    });
  } catch (err) {
    console.error("[API availability] Error:", err);
    return NextResponse.json(
      { error: "Unable to check appointment availability right now." },
      { status: 500 }
    );
  }
}
