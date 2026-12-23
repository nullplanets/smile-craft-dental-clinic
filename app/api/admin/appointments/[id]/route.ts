import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { appointmentStatusUpdateSchema } from "@/lib/validations";
import { sendPatientStatusUpdateEmail } from "@/lib/services/email";
import { sendPatientStatusWhatsApp } from "@/lib/services/whatsapp";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid appointment ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const appointment = await Appointment.findById(id).lean();
    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }
    return NextResponse.json({ appointment });
  } catch (err) {
    console.error("[API admin/appointments/[id] GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch appointment." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid appointment ID." }, { status: 400 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = appointmentStatusUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }

    const nextDate = parsed.data.appointmentDate ?? appointment.appointmentDate;
    const nextTime = parsed.data.appointmentTime ?? appointment.appointmentTime;
    const nextStatus = parsed.data.status ?? appointment.status;

    if (nextStatus === "Confirmed") {
      const conflict = await Appointment.findOne({
        _id: { $ne: appointment._id },
        appointmentDate: nextDate,
        appointmentTime: nextTime,
        status: "Confirmed",
      }).lean();
      if (conflict) {
        return NextResponse.json(
          {
            error: `Slot conflict: ${conflict.patientName} (${conflict.appointmentId}) is already confirmed for ${nextDate} at ${nextTime}.`,
          },
          { status: 409 }
        );
      }
    }

    appointment.status = nextStatus;
    appointment.appointmentDate = nextDate;
    appointment.appointmentTime = nextTime;
    if (parsed.data.doctor !== undefined) appointment.doctor = parsed.data.doctor;
    if (parsed.data.notes !== undefined) appointment.notes = parsed.data.notes;
    await appointment.save();

    const notifyResults: {
      email?: { sent: boolean; error?: string };
      whatsapp?: { sent: boolean; error?: string };
    } = {};

    if (parsed.data.notifyPatient && appointment.email) {
      notifyResults.email = await sendPatientStatusUpdateEmail(appointment);
    }
    if (parsed.data.notifyWhatsApp) {
      notifyResults.whatsapp = await sendPatientStatusWhatsApp(appointment);
    }

    return NextResponse.json({
      success: true,
      appointment,
      notifications: notifyResults,
    });
  } catch (err) {
    console.error("[API admin/appointments/[id] PATCH] Error:", err);
    return NextResponse.json(
      { error: "Failed to update appointment." },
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
    return NextResponse.json({ error: "Invalid appointment ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[API admin/appointments/[id] DELETE] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete appointment." },
      { status: 500 }
    );
  }
}
