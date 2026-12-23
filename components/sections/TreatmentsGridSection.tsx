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
    <section className="border-y border-[#e6eff0] bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <FadeInView className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal-deep">
              Treatments &amp; Services
            </p>
            <h2 className="font-serif mt-3 text-3xl font-medium leading-tight tracking-[-0.015em] text-foreground sm:text-4xl">
              Comprehensive Care for Every Stage of Your Smile
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-brand-muted">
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
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e0ecee] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/45 hover:shadow-[0_20px_44px_-22px_rgba(8,144,160,0.28)]"
              >
                {treatment.imageUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={treatment.imageUrl}
                      alt={treatment.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative flex items-center justify-between px-6 pt-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal-soft to-brand-green-soft text-brand-teal-deep ring-1 ring-[#d7e9ec] transition-colors group-hover:from-brand-teal group-hover:to-brand-green group-hover:text-white group-hover:ring-transparent">
                      <DynamicIcon name={treatment.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#9eb4b8]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 pt-5">
                  <h3 className="font-serif text-[1.35rem] font-medium text-foreground transition-colors group-hover:text-brand-teal-deep">
                    {treatment.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-muted">
                    {treatment.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#eef4f5] pt-4 text-sm font-semibold text-brand-teal-deep">
                    <span>Learn More</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-green-deep" />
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
