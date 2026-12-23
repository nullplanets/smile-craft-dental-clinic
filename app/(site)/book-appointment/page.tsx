import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { AppointmentForm } from "@/components/booking/AppointmentForm";
import {
  getPublicDoctors,
  getPublicSettings,
  getPublicTreatments,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a dental appointment online at Smile Craft Dental Clinic in Kuzhalmannam, Palakkad. Open Monday – Saturday 9:30 AM – 7:00 PM and Sunday 10:00 AM – 2:00 PM.",
  alternates: { canonical: "/book-appointment" },
};

export default async function BookAppointmentPage() {
  const [treatments, doctors, settings] = await Promise.all([
    getPublicTreatments(),
    getPublicDoctors(),
    getPublicSettings(),
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to book an appointment."
  );

  return (
    <>
      <PageHeroBanner
        eyebrow="Online Booking"
        title="Book an Appointment"
        description="Choose your preferred treatment, doctor, date, and consultation time. Our clinic team will contact you to confirm your appointment."
        breadcrumbLabel="Book Appointment"
      />

      <section className="bg-surface/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="h-[620px] animate-pulse rounded-[28px] border border-[#dcebed] bg-white" />
                }
              >
                <AppointmentForm
                  treatments={treatments}
                  doctors={doctors}
                  settings={settings}
                />
              </Suspense>
            </div>

            {/* Info Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-[24px] border border-[#dfecef] bg-white p-6 shadow-card">
                <h2 className="text-xl font-bold tracking-[-0.015em] text-foreground">
                  Clinic Information
                </h2>
                <div className="mt-5 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="w-full space-y-1.5">
                      <p className="font-semibold text-foreground">Working Hours</p>
                      {settings.workingHours.map((wh) => (
                        <p
                          key={wh.days}
                          className="flex justify-between gap-2 text-xs text-brand-muted"
                        >
                          <span>{wh.days}</span>
                          <span className="font-medium text-brand-charcoal">
                            {wh.hours}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">Address</p>
                      <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                        {settings.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">
                        Confirmation Process
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                        All online requests start as <strong>Pending</strong>. We
                        confirm each slot directly so there are never double
                        bookings or surprises.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#d6e8c2] bg-brand-green-soft/75 p-6">
                <h3 className="text-sm font-bold text-brand-green-deep">
                  Prefer Instant Assistance?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-charcoal">
                  Speak directly with our front desk by phone or WhatsApp during
                  clinic hours.
                </p>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={`tel:${settings.phone}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-brand-teal-dark shadow-sm hover:bg-brand-teal-soft transition-colors"
                  >
                    <Phone className="h-4 w-4 text-brand-teal" />
                    <span>Call {settings.phone}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25A55F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e9151] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
