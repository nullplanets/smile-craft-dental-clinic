import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { AppointmentStatus } from "@/types";

export interface IAppointment extends Document {
  appointmentId: string;
  patientName: string;
  phone: string;
  email?: string;
  treatment: string;
  treatmentSlug?: string;
  doctor?: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string;
  message?: string;
  status: AppointmentStatus;
  notes?: string;
  notifications: {
    clinicEmailSent: boolean;
    patientEmailSent: boolean;
    clinicWhatsAppSent: boolean;
    lastError?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    appointmentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    patientName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    treatment: { type: String, required: true, trim: true, maxlength: 160 },
    treatmentSlug: { type: String, trim: true },
    doctor: { type: String, trim: true, maxlength: 160 },
    appointmentDate: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
      index: true,
    },
    appointmentTime: { type: String, required: true, trim: true },
    message: { type: String, trim: true, maxlength: 1500 },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
      index: true,
    },
    notes: { type: String, trim: true, maxlength: 1500 },
    notifications: {
      clinicEmailSent: { type: Boolean, default: false },
      patientEmailSent: { type: Boolean, default: false },
      clinicWhatsAppSent: { type: Boolean, default: false },
      lastError: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

AppointmentSchema.index({
  appointmentDate: 1,
  appointmentTime: 1,
  status: 1,
});
AppointmentSchema.index({ createdAt: -1 });
AppointmentSchema.index({ phone: 1, appointmentDate: 1 });

export const Appointment: Model<IAppointment> =
  mongoose.models.Appointment ||
  mongoose.model<IAppointment>("Appointment", AppointmentSchema);
