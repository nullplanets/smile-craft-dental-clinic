import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import type { TreatmentDTO } from "@/types";

export function TreatmentsGridSection({
  treatments,
  showHeader = true,
}: {
  treatments: TreatmentDTO[];
  showHeader?: boolean;
}) {
  return (
    <section className="relative border-y border-[#e3eef0] bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <FadeInView className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4e7ea] bg-white px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-teal-deep shadow-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-brand-gradient"
                aria-hidden="true"
              />
              Treatments &amp; Services
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]">
              Comprehensive Care for Every Stage of Your Smile
            </h2>
            <p className="mt-4 text-[15.5px] font-normal leading-relaxed text-brand-muted">
              Explore our dental treatments in Kuzhalmannam, Palakkad. Each care
              plan starts with an unhurried consultation tailored to your needs.
            </p>
          </FadeInView>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, idx) => (
            <FadeInView key={treatment._id || treatment.slug} delay={idx * 0.04}>
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dfecef] bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-teal/45 hover:shadow-[0_24px_48px_-24px_rgba(8,144,160,0.3)]"
              >
                {/* Consistent 16:9 top visual frame for every treatment card */}
                {treatment.imageUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={treatment.imageUrl}
                      alt={treatment.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#102428]/20 to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-brand-teal-dark backdrop-blur-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/8.2] w-full items-center justify-between overflow-hidden bg-gradient-to-br from-[#edf7f8] via-[#f6fbfb] to-[#f1f8e8] px-6">
                    <div
                      aria-hidden="true"
                      className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-brand-teal/15 transition-transform duration-500 group-hover:scale-125"
                    />
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-teal-deep shadow-sm ring-1 ring-[#d3e7ea] transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent group-hover:scale-105">
                      <DynamicIcon name={treatment.icon} className="h-6 w-6" />
                    </span>
                    <span className="relative text-2xl font-extrabold tabular-nums tracking-tight text-brand-teal/20 transition-colors group-hover:text-brand-teal/35">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[1.2rem] font-bold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand-teal-deep">
                    {treatment.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] font-normal leading-relaxed text-brand-muted">
                    {treatment.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#edf4f5] pt-4 text-[13.5px] font-bold text-brand-teal-deep">
                    <span>Learn More</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal-soft text-brand-teal-deep transition-all duration-200 group-hover:bg-brand-gradient group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
