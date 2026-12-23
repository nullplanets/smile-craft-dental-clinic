import { FadeInView } from "@/components/ui/MotionPrimitives";
import { DoctorsCarousel } from "@/components/sections/DoctorsCarousel";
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
          ? "relative overflow-hidden bg-white py-16 lg:py-20"
          : "relative overflow-hidden border-t border-[#e3eef0] bg-gradient-to-b from-[#f6fbfb] to-white py-20 lg:py-28"
      }
    >
      {/* Subtle ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand-teal/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-brand-green/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <FadeInView className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4e7ea] bg-white px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-teal-deep shadow-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-brand-gradient"
                aria-hidden="true"
              />
              Our Doctors
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]">
              Meet Our Dental Specialists
            </h2>
            <p className="mt-4 text-[15.5px] font-normal leading-relaxed text-brand-muted">
              Dedicated clinicians committed to careful diagnosis, gentle
              communication, and personalised treatment plans at Smile Craft
              Dental Clinic.
            </p>
          </FadeInView>
        )}

        <DoctorsCarousel doctors={doctors} />
      </div>
    </section>
  );
}
