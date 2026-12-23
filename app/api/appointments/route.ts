import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { CLINIC_CONSTANTS } from "@/lib/defaults";
import { ensureInitialDataSeeded } from "@/lib/seed";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { appointmentFormSchema } from "@/lib/validations";
import {
  getTodayIST,
  isSundayDate,
  parseTimeToMinutes,
  sanitizeString,
} from "@/lib/utils";
import { Appointment } from "@/models/Appointment";
import { WebsiteSettings } from "@/models/WebsiteSettings";
import {
  sendClinicAppointmentEmail,
  sendPatientAcknowledgementEmail,
} from "@/lib/services/email";
import { sendClinicWhatsAppAlert } from "@/lib/services/whatsapp";

function generateAppointmentRef(dateStr: string): string {
  const compact = dateStr.replace(/-/g, "");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SCDC-${compact}-${suffix}`;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit("appointments", ip, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many appointment requests submitted recently. Please wait a few minutes or call us directly at 8089426329.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json(
        {
          error:
            "Online appointment storage is temporarily unavailable because the clinic database is not connected yet. Please call or WhatsApp us at 8089426329 to schedule your visit.",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = appointmentFormSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message || "Please check the form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    // Honeypot check for spam bots
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { error: "Unable to process request." },
        { status: 400 }
      );
    }

    await ensureInitialDataSeeded();
    await connectDB();

    const settings = await WebsiteSettings.findOne({ key: "default" }).lean();
    const isSunday = isSundayDate(data.appointmentDate);
    const allowedSlots = isSunday
      ? settings?.appointmentSlots?.sunday?.length
        ? settings.appointmentSlots.sunday
        : CLINIC_CONSTANTS.sundaySlots
      : settings?.appointmentSlots?.weekday?.length
        ? settings.appointmentSlots.weekday
        : CLINIC_CONSTANTS.weekdaySlots;

    // Validate time respects working hours and configured slots
    if (!allowedSlots.includes(data.appointmentTime)) {
      return NextResponse.json(
        {
          error: isSunday
            ? "Selected time is outside Sunday working hours (10:00 AM – 2:00 PM). Please pick an available Sunday slot."
            : "Selected time is outside clinic working hours (Monday – Saturday: 9:30 AM – 7:00 PM).",
        },
        { status: 400 }
      );
    }

    // If booking for today, disallow slots already passed in IST
    if (data.appointmentDate === getTodayIST()) {
      const nowParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const h = Number(nowParts.find((p) => p.type === "hour")?.value ?? 0);
      const m = Number(nowParts.find((p) => p.type === "minute")?.value ?? 0);
      const currentMinutes = h * 60 + m;
      const slotMinutes = parseTimeToMinutes(data.appointmentTime);
      if (slotMinutes !== null && slotMinutes <= currentMinutes) {
        return NextResponse.json(
          {
            error:
              "This time slot has already passed today. Please choose a later slot or another date.",
          },
          { status: 400 }
        );
      }
    }

    // Prevent conflicting confirmed booking on same date & time
    const confirmedConflict = await Appointment.findOne({
      appointmentDate: data.appointmentDate,
      appointmentTime: data.appointmentTime,
      status: "Confirmed",
    }).lean();

    if (confirmedConflict) {
      return NextResponse.json(
        {
          error:
            "This time slot has already been confirmed for another patient. Please select a different preferred time.",
        },
        { status: 409 }
      );
    }

    // Prevent accidental duplicate Pending submission by same phone, date & time
    const cleanPhone = sanitizeString(data.phone, 20);
    const duplicatePending = await Appointment.findOne({
      phone: cleanPhone,
      appointmentDate: data.appointmentDate,
      appointmentTime: data.appointmentTime,
      status: "Pending",
    }).lean();

    if (duplicatePending) {
      return NextResponse.json(
        {
          error: `You already have a pending request (${duplicatePending.appointmentId}) for this date and time. Our team will contact you shortly.`,
        },
        { status: 409 }
      );
    }

    // Create unique appointment ID
    let appointmentId = generateAppointmentRef(data.appointmentDate);
    for (let i = 0; i < 4; i++) {
      const exists = await Appointment.exists({ appointmentId });
      if (!exists) break;
      appointmentId = generateAppointmentRef(data.appointmentDate);
    }

    const appointment = await Appointment.create({
      appointmentId,
      patientName: sanitizeString(data.patientName, 120),
      phone: cleanPhone,
      email: data.email ? sanitizeString(data.email.toLowerCase(), 160) : undefined,
      treatment: sanitizeString(data.treatment, 160),
      treatmentSlug: data.treatmentSlug ? sanitizeString(data.treatmentSlug, 140) : undefined,
      doctor: data.doctor ? sanitizeString(data.doctor, 160) : "",
      appointmentDate: data.appointmentDate,
      appointmentTime: sanitizeString(data.appointmentTime, 20),
      message: data.message ? sanitizeString(data.message, 1500) : "",
      status: "Pending",
    });

    // Send notifications gracefully (never fail appointment persistence)
    const prefs = settings?.notifications ?? {
      clinicEmailNotifications: true,
      patientEmailNotifications: true,
      whatsappNotifications: true,
    };

    const [clinicEmailRes, patientEmailRes, waRes] = await Promise.all([
      prefs.clinicEmailNotifications
        ? sendClinicAppointmentEmail(appointment, settings?.email)
        : Promise.resolve({ sent: false, error: "Disabled in settings" }),
      prefs.patientEmailNotifications && appointment.email
        ? sendPatientAcknowledgementEmail(appointment)
        : Promise.resolve({ sent: false, error: undefined }),
      prefs.whatsappNotifications
        ? sendClinicWhatsAppAlert(appointment, settings?.whatsappNumber)
        : Promise.resolve({ sent: false, error: "Disabled in settings" }),
    ]);

    const errors: string[] = [];
    if (clinicEmailRes.error && prefs.clinicEmailNotifications) {
      errors.push(`Clinic email: ${clinicEmailRes.error}`);
    }
    if (patientEmailRes.error && prefs.patientEmailNotifications && appointment.email) {
      errors.push(`Patient email: ${patientEmailRes.error}`);
    }
    if (waRes.error && prefs.whatsappNotifications) {
      errors.push(`WhatsApp: ${waRes.error}`);
    }

    appointment.notifications = {
      clinicEmailSent: clinicEmailRes.sent,
      patientEmailSent: patientEmailRes.sent,
      clinicWhatsAppSent: waRes.sent,
      lastError: errors.length > 0 ? errors.join(" | ") : undefined,
    };
    await appointment.save();

    return NextResponse.json(
      {
        success: true,
        appointmentId: appointment.appointmentId,
        status: appointment.status,
        appointment: {
          appointmentId: appointment.appointmentId,
          patientName: appointment.patientName,
          treatment: appointment.treatment,
          doctor: appointment.doctor,
          appointmentDate: appointment.appointmentDate,
          appointmentTime: appointment.appointmentTime,
          status: appointment.status,
        },
        message:
          "Your appointment request has been submitted and is currently Pending confirmation from Smile Craft Dental Clinic.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[API appointments POST] Error:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your appointment request due to a server error. Please try again or call 8089426329.",
      },
      { status: 500 }
    );
  }
}
