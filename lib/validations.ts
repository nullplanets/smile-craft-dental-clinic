import { z } from "zod";
import { getTodayIST } from "./utils";

const phoneRegex = /^[+]?[\d\s-]{10,16}$/;

export const appointmentFormSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit mobile number.")
    .max(18, "Phone number is too long.")
    .regex(phoneRegex, "Please enter a valid mobile number.")
    .refine((val) => {
      const digits = val.replace(/[^\d]/g, "");
      return digits.length >= 10 && digits.length <= 13;
    }, "Mobile number must contain 10 to 13 digits."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  treatment: z
    .string()
    .trim()
    .min(2, "Please select a treatment."),
  treatmentSlug: z.string().trim().optional().or(z.literal("")),
  doctor: z.string().trim().max(160).optional().or(z.literal("")),
  appointmentDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date.")
    .refine((dateStr) => dateStr >= getTodayIST(), {
      message: "Appointment date cannot be in the past.",
    }),
  appointmentTime: z
    .string()
    .trim()
    .min(4, "Please choose a preferred time slot."),
  message: z.string().trim().max(1500, "Message is too long.").optional().or(z.literal("")),
  // Honeypot field for spam protection (should remain empty)
  website: z.string().max(0).optional().or(z.literal("")),
});

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const appointmentStatusUpdateSchema = z.object({
  status: z.enum(["Pending", "Confirmed", "Completed", "Cancelled"]).optional(),
  appointmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  appointmentTime: z.string().trim().min(4).optional(),
  doctor: z.string().trim().max(160).optional(),
  notes: z.string().trim().max(1500).optional(),
  notifyPatient: z.boolean().optional(),
  notifyWhatsApp: z.boolean().optional(),
});

export const treatmentSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140).optional(),
  shortDescription: z.string().trim().min(10).max(320),
  description: z.string().trim().min(20),
  imageUrl: z.string().trim().optional().or(z.literal("")),
  imagePublicId: z.string().trim().optional().or(z.literal("")),
  icon: z.string().trim().min(1).max(60).default("Stethoscope"),
  benefits: z.array(z.string().trim().min(1)).default([]),
  infoSections: z
    .array(
      z.object({
        heading: z.string().trim().min(1),
        body: z.string().trim().min(1),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(1),
        answer: z.string().trim().min(1),
      })
    )
    .default([]),
  seoTitle: z.string().trim().max(160).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(320).optional().or(z.literal("")),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const doctorSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140).optional(),
  qualification: z.string().trim().min(2).max(200),
  specialisation: z.string().trim().min(2).max(200),
  bio: z.string().trim().min(10),
  imageUrl: z.string().trim().optional().or(z.literal("")),
  imagePublicId: z.string().trim().optional().or(z.literal("")),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  category: z.string().trim().min(2).max(80).default("Clinic Interior"),
  imageUrl: z.string().trim().url("Valid image URL is required."),
  imagePublicId: z.string().trim().optional().or(z.literal("")),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, "Current password is required."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters.")
    .max(128),
});
