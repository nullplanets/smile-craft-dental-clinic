import type { IAppointment } from "@/models/Appointment";
import { formatDateDisplay } from "@/lib/utils";

export function isWhatsAppConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN &&
      process.env.WHATSAPP_PHONE_NUMBER_ID &&
      process.env.WHATSAPP_CLINIC_NUMBER
  );
}

function normalizePhoneForCloudApi(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

async function sendCloudApiPayload(
  payload: Record<string, unknown>
): Promise<{ sent: boolean; error?: string }> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return { sent: false, error: "WhatsApp Cloud API credentials not configured" };
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          ...payload,
        }),
      }
    );

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error("[WhatsApp Cloud API] Error response:", res.status, errBody);
      return {
        sent: false,
        error: `WhatsApp API returned HTTP ${res.status}`,
      };
    }

    return { sent: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "WhatsApp request failed";
    console.error("[WhatsApp Cloud API] Request error:", message);
    return { sent: false, error: message };
  }
}

export async function sendClinicWhatsAppAlert(
  appointment: IAppointment,
  overrideClinicNumber?: string
): Promise<{ sent: boolean; error?: string }> {
  if (!isWhatsAppConfigured()) {
    return { sent: false, error: "WhatsApp Cloud API not configured" };
  }

  const target = normalizePhoneForCloudApi(
    overrideClinicNumber || process.env.WHATSAPP_CLINIC_NUMBER || ""
  );
  if (!target) {
    return { sent: false, error: "WhatsApp clinic number missing" };
  }

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  if (templateName) {
    return sendCloudApiPayload({
      to: target,
      type: "template",
      template: {
        name: templateName,
        language: { code: templateLang },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: appointment.appointmentId },
              { type: "text", text: appointment.patientName },
              { type: "text", text: appointment.phone },
              { type: "text", text: appointment.treatment },
              { type: "text", text: appointment.doctor || "Any available doctor" },
              {
                type: "text",
                text: `${formatDateDisplay(appointment.appointmentDate)} at ${appointment.appointmentTime}`,
              },
            ],
          },
        ],
      },
    });
  }

  // Note: free-form text messages require an active 24-hour conversation window
  // on Meta's WhatsApp Business Platform. Configure WHATSAPP_TEMPLATE_NAME with
  // an approved template for business-initiated notifications.
  const textBody = [
    `New Appointment Request — Smile Craft Dental Clinic`,
    `Reference ID: ${appointment.appointmentId}`,
    `Patient: ${appointment.patientName}`,
    `Mobile: ${appointment.phone}`,
    `Treatment: ${appointment.treatment}`,
    `Doctor: ${appointment.doctor || "No preference"}`,
    `Preferred: ${formatDateDisplay(appointment.appointmentDate)} at ${appointment.appointmentTime}`,
    `Status: ${appointment.status}`,
  ].join("\n");

  return sendCloudApiPayload({
    to: target,
    type: "text",
    text: { body: textBody },
  });
}

export async function sendPatientStatusWhatsApp(
  appointment: IAppointment
): Promise<{ sent: boolean; error?: string }> {
  if (!isWhatsAppConfigured()) {
    return { sent: false, error: "WhatsApp Cloud API not configured" };
  }
  const to = normalizePhoneForCloudApi(appointment.phone);
  const templateName = process.env.WHATSAPP_PATIENT_STATUS_TEMPLATE?.trim();
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  if (templateName) {
    return sendCloudApiPayload({
      to,
      type: "template",
      template: {
        name: templateName,
        language: { code: templateLang },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: appointment.patientName },
              { type: "text", text: appointment.status },
              { type: "text", text: appointment.appointmentId },
              {
                type: "text",
                text: `${formatDateDisplay(appointment.appointmentDate)} at ${appointment.appointmentTime}`,
              },
            ],
          },
        ],
      },
    });
  }

  const textBody = [
    `Smile Craft Dental Clinic — Appointment Update`,
    `Hello ${appointment.patientName},`,
    `Your appointment (${appointment.appointmentId}) status is now: ${appointment.status}.`,
    `Treatment: ${appointment.treatment}`,
    `Scheduled: ${formatDateDisplay(appointment.appointmentDate)} at ${appointment.appointmentTime}`,
    `For queries, call 8089426329.`,
  ].join("\n");

  return sendCloudApiPayload({
    to,
    type: "text",
    text: { body: textBody },
  });
}
