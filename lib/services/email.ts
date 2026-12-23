import nodemailer from "nodemailer";
import type { IAppointment } from "@/models/Appointment";
import { CLINIC_CONSTANTS } from "@/lib/defaults";
import { escapeHtml, formatDateDisplay } from "@/lib/utils";

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD
  );
}

function getTransporter() {
  const port = Number(process.env.SMTP_PORT || "465");
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

function getFromHeader(): string {
  const fromName = process.env.SMTP_FROM_NAME || CLINIC_CONSTANTS.businessName;
  const fromEmail = process.env.SMTP_USER || CLINIC_CONSTANTS.email;
  return `"${fromName}" <${fromEmail}>`;
}

function wrapEmailLayout(title: string, badge: string, bodyHtml: string): string {
  return `
  <!doctype html>
  <html lang="en">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
  <body style="margin:0;padding:0;background:#f4f8f8;font-family:Arial,Helvetica,sans-serif;color:#1e292b;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8f8;padding:32px 16px;">
      <tr>
        <td align="center">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2ecef;">
            <tr>
              <td style="background:linear-gradient(135deg,#0890A0 0%,#3a9c5a 55%,#68A818 100%);padding:26px 32px;color:#ffffff;">
                <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;opacity:0.9;">${escapeHtml(badge)}</p>
                <h1 style="margin:0;font-size:22px;font-weight:700;line-height:1.3;">${escapeHtml(title)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;font-size:14px;line-height:1.65;color:#2e3a3d;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="background:#f8fbfb;border-top:1px solid #e7f0f2;padding:18px 32px;font-size:12px;color:#5c6b6e;line-height:1.6;">
                <strong style="color:#1e292b;">${escapeHtml(CLINIC_CONSTANTS.businessName)}</strong><br/>
                ${escapeHtml(CLINIC_CONSTANTS.fullAddress)}<br/>
                Phone: ${escapeHtml(CLINIC_CONSTANTS.phone)} &middot; Email: ${escapeHtml(CLINIC_CONSTANTS.email)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
}

function buildDetailsTable(appointment: IAppointment): string {
  const rows: [string, string][] = [
    ["Reference ID", appointment.appointmentId],
    ["Patient Name", appointment.patientName],
    ["Mobile Number", appointment.phone],
    ["Email", appointment.email || "Not provided"],
    ["Treatment", appointment.treatment],
    ["Preferred Doctor", appointment.doctor || "No preference"],
    ["Preferred Date", formatDateDisplay(appointment.appointmentDate)],
    ["Preferred Time", appointment.appointmentTime],
    ["Status", appointment.status],
  ];
  if (appointment.message) {
    rows.push(["Message", appointment.message]);
  }
  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0;border-collapse:collapse;border:1px solid #e6eef0;border-radius:10px;overflow:hidden;">
      ${rows
        .map(
          ([label, val], idx) => `
          <tr style="background:${idx % 2 === 0 ? "#ffffff" : "#f7fbfb"};">
            <td style="padding:10px 14px;font-size:13px;font-weight:600;color:#4a5a5d;width:38%;border-bottom:1px solid #edf3f4;">${escapeHtml(label)}</td>
            <td style="padding:10px 14px;font-size:13px;color:#1b2628;border-bottom:1px solid #edf3f4;">${escapeHtml(val)}</td>
          </tr>
        `
        )
        .join("")}
    </table>
  `;
}

export async function sendClinicAppointmentEmail(
  appointment: IAppointment,
  clinicEmailOverride?: string
): Promise<{ sent: boolean; error?: string }> {
  if (!isSmtpConfigured()) {
    return { sent: false, error: "SMTP not configured" };
  }
  try {
    const transporter = getTransporter();
    const to =
      clinicEmailOverride ||
      process.env.CLINIC_EMAIL ||
      CLINIC_CONSTANTS.email;
    const html = wrapEmailLayout(
      `New Appointment Request — ${appointment.appointmentId}`,
      "Clinic Notification",
      `
        <p style="margin:0 0 12px;">A new appointment request has been submitted through the Smile Craft Dental Clinic website and is awaiting your confirmation.</p>
        ${buildDetailsTable(appointment)}
        <p style="margin:16px 0 0;font-size:13px;color:#4a5a5d;">Please review and confirm or reschedule this request in your Admin Dashboard.</p>
      `
    );
    await transporter.sendMail({
      from: getFromHeader(),
      to,
      replyTo: appointment.email || undefined,
      subject: `New Appointment Request: ${appointment.patientName} (${appointment.appointmentId})`,
      html,
    });
    return { sent: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Email send failed";
    console.error("[Email] Clinic notification error:", message);
    return { sent: false, error: message };
  }
}

export async function sendPatientAcknowledgementEmail(
  appointment: IAppointment
): Promise<{ sent: boolean; error?: string }> {
  if (!appointment.email || !isSmtpConfigured()) {
    return {
      sent: false,
      error: !appointment.email ? "No patient email" : "SMTP not configured",
    };
  }
  try {
    const transporter = getTransporter();
    const html = wrapEmailLayout(
      "Appointment Request Received",
      "Pending Confirmation",
      `
        <p style="margin:0 0 12px;">Dear ${escapeHtml(appointment.patientName)},</p>
        <p style="margin:0 0 12px;">Thank you for reaching out to <strong>Smile Craft Dental Clinic</strong>. We have received your appointment request with reference ID <strong>${escapeHtml(appointment.appointmentId)}</strong>.</p>
        <p style="margin:0 0 12px;padding:12px 14px;background:#fef9e7;border:1px solid #f4e1a6;border-radius:10px;font-size:13px;color:#6e5209;">
          <strong>Please note:</strong> This request is currently <strong>Pending</strong>. Our clinic team will contact you to confirm your appointment slot.
        </p>
        ${buildDetailsTable(appointment)}
        <p style="margin:14px 0 0;font-size:13px;">If you need to update your request urgently, please call us on <strong>${escapeHtml(CLINIC_CONSTANTS.phone)}</strong>.</p>
      `
    );
    await transporter.sendMail({
      from: getFromHeader(),
      to: appointment.email,
      subject: `We Received Your Appointment Request (${appointment.appointmentId})`,
      html,
    });
    return { sent: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Email send failed";
    console.error("[Email] Patient acknowledgement error:", message);
    return { sent: false, error: message };
  }
}

export async function sendPatientStatusUpdateEmail(
  appointment: IAppointment
): Promise<{ sent: boolean; error?: string }> {
  if (!appointment.email || !isSmtpConfigured()) {
    return {
      sent: false,
      error: !appointment.email ? "No patient email" : "SMTP not configured",
    };
  }
  try {
    const transporter = getTransporter();
    const statusMessages: Record<string, string> = {
      Confirmed:
        "We are pleased to let you know that your appointment has been confirmed. We look forward to welcoming you at our clinic.",
      Pending:
        "Your appointment request has been updated and is currently pending confirmation from our clinic team.",
      Completed:
        "Thank you for visiting Smile Craft Dental Clinic. Please reach out if you have any post-visit questions.",
      Cancelled:
        "Your appointment has been cancelled. If you would like to reschedule, please contact us or submit a new request online.",
    };
    const intro = statusMessages[appointment.status] || statusMessages.Pending;
    const html = wrapEmailLayout(
      `Appointment ${appointment.status}`,
      `Status Update · ${appointment.appointmentId}`,
      `
        <p style="margin:0 0 12px;">Dear ${escapeHtml(appointment.patientName)},</p>
        <p style="margin:0 0 12px;">${escapeHtml(intro)}</p>
        ${buildDetailsTable(appointment)}
        <p style="margin:14px 0 0;font-size:13px;">For assistance, call us at <strong>${escapeHtml(CLINIC_CONSTANTS.phone)}</strong> or visit us in Kuzhalmannam, Palakkad.</p>
      `
    );
    await transporter.sendMail({
      from: getFromHeader(),
      to: appointment.email,
      subject: `Appointment ${appointment.status} — ${appointment.appointmentId} | Smile Craft Dental Clinic`,
      html,
    });
    return { sent: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Email send failed";
    console.error("[Email] Patient status update error:", message);
    return { sent: false, error: message };
  }
}
