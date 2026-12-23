import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, GraduationCap, Stethoscope } from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { getInitials } from "@/lib/utils";
import type { DoctorDTO } from "@/types";

export function DoctorsSection({
  doctors,
  showHeader = true,
  compact = false,
}: {
  doctors: DoctorDTO[];
  showHeader?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      className={
        compact
          ? "bg-white py-14"
          : "border-t border-[#e6eff0] bg-[#f7fbfb] py-20 lg:py-24"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <FadeInView className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal-deep">
              Our Doctors
            </p>
            <h2 className="font-serif mt-3 text-3xl font-medium leading-tight tracking-[-0.015em] text-foreground sm:text-4xl">
              Dedicated Dental Specialists
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-brand-muted">
              Meet the clinicians committed to clear diagnosis, gentle care, and
              individualised dental treatment at Smile Craft Dental Clinic.
            </p>
          </FadeInView>
        )}

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {doctors.map((doctor, idx) => (
            <FadeInView key={doctor._id || doctor.slug} delay={idx * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dfecef] bg-white shadow-card transition-all duration-300 hover:shadow-[0_22px_50px_-24px_rgba(8,82,92,0.22)]">
                {/* Portrait or dignified monogram frame (no fabricated portraits) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#edf7f8] via-[#f6faf9] to-[#eff6e6]">
                  {doctor.imageUrl ? (
                    <Image
                      src={doctor.imageUrl}
                      alt={doctor.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(8,144,160,0.09),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(104,168,24,0.10),transparent_55%)]"
                      />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-white bg-brand-gradient text-2xl font-semibold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(8,144,160,0.4)]">
                        {getInitials(doctor.name)}
                      </div>
                      <p className="relative mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-teal-deep">
                        Smile Craft Clinician
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-green-deep">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>{doctor.qualification}</span>
                    </span>
                  </div>

                  <h3 className="font-serif mt-4 text-2xl font-medium text-foreground">
                    {doctor.name}
                  </h3>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-brand-teal-deep">
                    <Stethoscope className="h-4 w-4 shrink-0" />
                    <span>{doctor.specialisation}</span>
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-muted">
                    {doctor.bio}
                  </p>

                  <div className="mt-6 border-t border-[#edf4f5] pt-5">
                    <Link
                      href={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal-deep transition-colors hover:text-brand-green-deep"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      <span>Request Consultation</span>
                    </Link>
                  </div>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
