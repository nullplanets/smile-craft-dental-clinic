"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MessageCircle,
  Phone,
  Stethoscope,
  User,
} from "lucide-react";
import {
  appointmentFormSchema,
  type AppointmentFormValues,
} from "@/lib/validations";
import {
  buildWhatsAppUrl,
  cn,
  formatDateDisplay,
  getTodayIST,
  isSundayDate,
} from "@/lib/utils";
import type { DoctorDTO, TreatmentDTO, WebsiteSettingsDTO } from "@/types";

interface SlotInfo {
  time: string;
  available: boolean;
  reason: string | null;
}

interface BookingResult {
  appointmentId: string;
  patientName: string;
  treatment: string;
  doctor?: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
}

export function AppointmentForm({
  treatments,
  doctors,
  settings,
}: {
  treatments: TreatmentDTO[];
  doctors: DoctorDTO[];
  settings: WebsiteSettingsDTO;
}) {
  const searchParams = useSearchParams();
  const initialTreatment = searchParams.get("treatment") || "";
  const initialDoctor = searchParams.get("doctor") || "";

  const today = getTodayIST();
  const [slots, setSlots] = useState<SlotInfo[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [workingHoursLabel, setWorkingHoursLabel] = useState("9:30 AM – 7:00 PM");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);

  const matchedTreatment = treatments.find(
    (t) =>
      t.slug === initialTreatment ||
      t.title.toLowerCase() === initialTreatment.toLowerCase()
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      patientName: "",
      phone: "",
      email: "",
      treatment: matchedTreatment?.title || "",
      treatmentSlug: matchedTreatment?.slug || "",
      doctor: initialDoctor || "",
      appointmentDate: today,
      appointmentTime: "",
      message: "",
      website: "",
    },
  });

  const selectedDate = useWatch({ control, name: "appointmentDate" });
  const selectedTime = useWatch({ control, name: "appointmentTime" });
  const selectedTreatment = useWatch({ control, name: "treatment" });

  useEffect(() => {
    if (!selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      return;
    }

    let cancelled = false;
    const loadSlots = async () => {
      setLoadingSlots(true);
      try {
        const res = await fetch(
          `/api/availability?date=${encodeURIComponent(selectedDate)}`
        );
        const data = await res.json();
        if (cancelled) return;
        if (Array.isArray(data.slots)) {
          setSlots(data.slots);
          setWorkingHoursLabel(
            data.workingHours ||
              (isSundayDate(selectedDate)
                ? "10:00 AM – 2:00 PM"
                : "9:30 AM – 7:00 PM")
          );
          if (
            selectedTime &&
            !data.slots.some(
              (s: SlotInfo) => s.time === selectedTime && s.available
            )
          ) {
            setValue("appointmentTime", "");
          }
        }
      } catch {
        if (cancelled) return;
        const fallback = isSundayDate(selectedDate)
          ? settings.appointmentSlots.sunday
          : settings.appointmentSlots.weekday;
        setSlots(fallback.map((time) => ({ time, available: true, reason: null })));
        setWorkingHoursLabel(
          isSundayDate(selectedDate) ? "10:00 AM – 2:00 PM" : "9:30 AM – 7:00 PM"
        );
      } finally {
        if (!cancelled) setLoadingSlots(false);
      }
    };

    const timer = setTimeout(loadSlots, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    selectedDate,
    selectedTime,
    setValue,
    settings.appointmentSlots.sunday,
    settings.appointmentSlots.weekday,
  ]);

  const onSubmit = async (values: AppointmentFormValues) => {
    setSubmitError(null);
    const chosen = treatments.find((t) => t.title === values.treatment);
    const payload = {
      ...values,
      treatmentSlug: chosen?.slug || "",
    };

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(
          data.error ||
            "We could not submit your appointment request. Please check your details or call 8089426329."
        );
        return;
      }

      setBookingResult(data.appointment);
      reset({
        patientName: "",
        phone: "",
        email: "",
        treatment: "",
        treatmentSlug: "",
        doctor: "",
        appointmentDate: today,
        appointmentTime: "",
        message: "",
        website: "",
      });
    } catch {
      setSubmitError(
        "Network error while submitting your request. Please try again or reach us on 8089426329."
      );
    }
  };

  if (bookingResult) {
    const waFollowUp = buildWhatsAppUrl(
      settings.whatsappNumber,
      `Hello Smile Craft Dental Clinic, I just submitted appointment request ${bookingResult.appointmentId} for ${bookingResult.treatment} on ${formatDateDisplay(bookingResult.appointmentDate)} at ${bookingResult.appointmentTime}. Please confirm availability.`
    );

    return (
      <div className="rounded-[28px] border border-[#cde5e8] bg-white p-7 shadow-soft sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal-soft text-brand-teal-deep ring-8 ring-brand-teal-soft/50">
            <CheckCircle2 className="h-8 w-8" />
          </span>

          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#f2dca0] bg-[#fef9e8] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#806008]">
            <Clock className="h-3.5 w-3.5" />
            <span>Status: Pending Confirmation</span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-foreground">
            Appointment Request Received
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
            Thank you, <strong className="text-foreground">{bookingResult.patientName}</strong>.
            Your request has been saved with Smile Craft Dental Clinic. Please
            note that this appointment is <strong>not yet confirmed</strong> — our
            team will contact you to confirm your slot.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-lg overflow-hidden rounded-2xl border border-[#dfecef] bg-surface">
          <div className="bg-brand-gradient flex items-center justify-between px-5 py-3 text-white">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] opacity-90">
              Reference ID
            </span>
            <span className="font-mono text-sm font-bold tracking-wide">
              {bookingResult.appointmentId}
            </span>
          </div>
          <dl className="divide-y divide-[#e6eff0] text-sm">
            <div className="flex justify-between gap-4 px-5 py-3">
              <dt className="text-brand-muted">Treatment</dt>
              <dd className="font-semibold text-foreground text-right">
                {bookingResult.treatment}
              </dd>
            </div>
            <div className="flex justify-between gap-4 px-5 py-3">
              <dt className="text-brand-muted">Preferred Doctor</dt>
              <dd className="font-semibold text-foreground text-right">
                {bookingResult.doctor || "No preference"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 px-5 py-3">
              <dt className="text-brand-muted">Preferred Date</dt>
              <dd className="font-semibold text-foreground text-right">
                {formatDateDisplay(bookingResult.appointmentDate)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 px-5 py-3">
              <dt className="text-brand-muted">Preferred Time</dt>
              <dd className="font-semibold text-foreground text-right">
                {bookingResult.appointmentTime}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waFollowUp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25A55F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e9151] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Message Clinic on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setBookingResult(null)}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#d0e3e6] bg-white px-6 py-3 text-sm font-semibold text-brand-charcoal hover:bg-brand-teal-soft transition-colors sm:w-auto"
          >
            Book Another Request
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-brand-muted">
          For urgent queries, call us directly on{" "}
          <a
            href={`tel:${settings.phone}`}
            className="font-semibold text-brand-teal-deep hover:underline"
          >
            {settings.phone}
          </a>{" "}
          or return{" "}
          <Link href="/" className="font-semibold text-brand-teal-deep hover:underline">
            Home
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-soft sm:p-9"
    >
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="mb-7 flex items-start justify-between gap-4 border-b border-[#eaf2f3] pb-5">
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
            Request an Appointment
          </h2>
          <p className="mt-1 text-sm text-brand-muted">
            Fill in your preferred details below. Our clinic team will confirm
            your booking promptly.
          </p>
        </div>
        <span className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-teal-soft text-brand-teal-deep">
          <CalendarCheck className="h-5 w-5" />
        </span>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="space-y-6">
        {/* Patient Info */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patientName"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
            >
              <User className="h-3.5 w-3.5 text-brand-teal" />
              <span>Patient Name *</span>
            </label>
            <input
              id="patientName"
              type="text"
              autoComplete="name"
              placeholder="Enter full name"
              {...register("patientName")}
              className={cn(
                "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-[#8ea1a5] transition-colors focus:border-brand-teal focus:bg-white focus:outline-none",
                errors.patientName ? "border-red-300" : "border-[#d8e6e9]"
              )}
            />
            {errors.patientName && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.patientName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
            >
              <Phone className="h-3.5 w-3.5 text-brand-teal" />
              <span>Mobile Number *</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. 9876543210"
              {...register("phone")}
              className={cn(
                "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-[#8ea1a5] transition-colors focus:border-brand-teal focus:bg-white focus:outline-none",
                errors.phone ? "border-red-300" : "border-[#d8e6e9]"
              )}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
          >
            Email Address{" "}
            <span className="font-normal normal-case tracking-normal text-brand-muted">
              (Optional — for acknowledgement &amp; status updates)
            </span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className={cn(
              "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-[#8ea1a5] transition-colors focus:border-brand-teal focus:bg-white focus:outline-none",
              errors.email ? "border-red-300" : "border-[#d8e6e9]"
            )}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Treatment & Doctor */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="treatment"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
            >
              <Stethoscope className="h-3.5 w-3.5 text-brand-teal" />
              <span>Select Treatment *</span>
            </label>
            <select
              id="treatment"
              {...register("treatment")}
              value={selectedTreatment}
              onChange={(e) => setValue("treatment", e.target.value, { shouldValidate: true })}
              className={cn(
                "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground transition-colors focus:border-brand-teal focus:bg-white focus:outline-none",
                errors.treatment ? "border-red-300" : "border-[#d8e6e9]"
              )}
            >
              <option value="">Choose a treatment...</option>
              {treatments.map((t) => (
                <option key={t.slug} value={t.title}>
                  {t.title}
                </option>
              ))}
              <option value="General Consultation">General Consultation</option>
            </select>
            {errors.treatment && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.treatment.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="doctor"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
            >
              Preferred Doctor{" "}
              <span className="font-normal normal-case tracking-normal text-brand-muted">
                (Optional)
              </span>
            </label>
            <select
              id="doctor"
              {...register("doctor")}
              className="w-full rounded-xl border border-[#d8e6e9] bg-surface/60 px-4 py-3 text-sm text-foreground transition-colors focus:border-brand-teal focus:bg-white focus:outline-none"
            >
              <option value="">No preference (first available)</option>
              {doctors.map((d) => (
                <option key={d.slug} value={d.name}>
                  {d.name} — {d.qualification}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Picker */}
        <div>
          <label
            htmlFor="appointmentDate"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
          >
            <Calendar className="h-3.5 w-3.5 text-brand-teal" />
            <span>Preferred Appointment Date *</span>
          </label>
          <input
            id="appointmentDate"
            type="date"
            min={today}
            {...register("appointmentDate")}
            className={cn(
              "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground transition-colors focus:border-brand-teal focus:bg-white focus:outline-none sm:max-w-xs",
              errors.appointmentDate ? "border-red-300" : "border-[#d8e6e9]"
            )}
          />
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-brand-muted">
            <Clock className="h-3.5 w-3.5 text-brand-green" />
            <span>
              {selectedDate && isSundayDate(selectedDate)
                ? `Sunday clinic hours: ${workingHoursLabel}`
                : `Clinic hours: ${workingHoursLabel}`}
            </span>
          </p>
          {errors.appointmentDate && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.appointmentDate.message}
            </p>
          )}
        </div>

        {/* Time Slots */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
              <Clock className="h-3.5 w-3.5 text-brand-teal" />
              <span>Preferred Time Slot *</span>
            </label>
            {loadingSlots && (
              <span className="inline-flex items-center gap-1 text-xs text-brand-muted">
                <Loader2 className="h-3 w-3 animate-spin" />
                Checking availability...
              </span>
            )}
          </div>

          <input type="hidden" {...register("appointmentTime")} />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5">
            {slots.map((slot) => {
              const active = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() =>
                    setValue("appointmentTime", slot.time, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition-all tabular-nums",
                    !slot.available &&
                      "cursor-not-allowed border-[#e9eff0] bg-[#f4f7f7] text-[#a6b6b9] line-through",
                    slot.available &&
                      !active &&
                      "border-[#d8e6e9] bg-surface/60 text-brand-charcoal hover:border-brand-teal hover:bg-brand-teal-soft/70",
                    active &&
                      "border-transparent bg-brand-gradient text-white shadow-sm"
                  )}
                  title={
                    slot.reason === "booked"
                      ? "Already confirmed for another patient"
                      : slot.reason === "past"
                        ? "Unavailable past date"
                        : slot.time
                  }
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
          {errors.appointmentTime && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.appointmentTime.message}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
          >
            Additional Message{" "}
            <span className="font-normal normal-case tracking-normal text-brand-muted">
              (Optional)
            </span>
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Share any dental concerns, pain, or questions you would like the doctor to know..."
            {...register("message")}
            className="w-full resize-y rounded-xl border border-[#d8e6e9] bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-[#8ea1a5] transition-colors focus:border-brand-teal focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Pending notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[#dcebed] bg-brand-teal-soft/55 px-4 py-3 text-xs leading-relaxed text-brand-teal-dark">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
          <span>
            Submitting this form sends an appointment request marked{" "}
            <strong>Pending</strong>. Our clinic team will reach out to confirm
            your final slot.
          </span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand-gradient bg-brand-gradient-hover inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(8,144,160,0.5)] transition-all hover:-translate-y-0.5 disabled:opacity-65 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <CalendarCheck className="h-4 w-4" />
              <span>Submit Appointment Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
