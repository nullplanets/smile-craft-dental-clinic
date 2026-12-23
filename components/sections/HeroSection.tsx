import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, MapPin } from "lucide-react";
import { HeroReveal } from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function HeroSection({ settings }: { settings: WebsiteSettingsDTO }) {
  const { hero } = settings;

  return (
    <section className="bg-hero-wash relative overflow-hidden border-b border-[#e8f1f2]">
      {/* Subtle geometric accent arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-teal/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-brand-green/[0.07] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <HeroReveal delay={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d2e6e9] bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-teal-deep shadow-sm">
                <span
                  className="h-2 w-2 rounded-full bg-brand-gradient"
                  aria-hidden="true"
                />
                {hero.eyebrow}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.07}>
              <h1 className="font-serif text-[2.45rem] font-medium leading-[1.1] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                {hero.headline.includes("Expert Care") ? (
                  <>
                    Your Smile Deserves{" "}
                    <span className="text-brand-gradient italic font-normal">
                      Expert Care.
                    </span>
                  </>
                ) : (
                  hero.headline
                )}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <p className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-[17.5px]">
                {hero.subheadline}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/book-appointment"
                  className="bg-brand-gradient bg-brand-gradient-hover inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(8,144,160,0.52)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-10px_rgba(8,144,160,0.58)]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{hero.primaryCtaLabel}</span>
                </Link>
                <Link
                  href="/treatments"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#cce1e4] bg-white px-7 py-3.5 text-sm font-semibold text-brand-teal-dark transition-all hover:border-brand-teal hover:bg-brand-teal-soft/60"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </HeroReveal>

            {/* Small Trust Indicators (factual, no invented claims) */}
            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#e4eff0] pt-6">
                {hero.trustIndicators.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-brand-charcoal sm:text-[13px]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          {/* Framed Architectural Visual */}
          <div className="lg:col-span-6">
            <HeroReveal delay={0.14} yOffset={22} className="relative">
              {/* Soft background card offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-teal/15 via-transparent to-brand-green/15 blur-xl"
              />

              <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white p-2 shadow-[0_28px_70px_-24px_rgba(8,82,92,0.22)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-surface">
                  <Image
                    src={hero.imageUrl || "/images/hero-clinic.jpg"}
                    alt="Serene modern dental consultation suite at Smile Craft Dental Clinic"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Refined floating info card (real clinic hours & location) */}
              <div className="mt-4 flex flex-col gap-2 sm:mt-0 sm:flex-row sm:items-center sm:justify-between lg:absolute lg:-bottom-6 lg:left-6 lg:right-6 lg:rounded-2xl lg:border lg:border-[#e3eef0] lg:bg-white/95 lg:px-5 lg:py-3.5 lg:shadow-soft lg:backdrop-blur-md">
                <div className="flex items-center gap-3 rounded-2xl border border-[#e3eef0] bg-white px-4 py-3 shadow-card lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-muted">
                      Location
                    </p>
                    <p className="truncate text-xs font-semibold text-foreground sm:text-[13px]">
                      Kulavanmukku, Kuzhalmannam
                    </p>
                  </div>
                </div>

                <div
                  className="hidden h-8 w-px bg-[#e4eff0] lg:block"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3 rounded-2xl border border-[#e3eef0] bg-white px-4 py-3 shadow-card lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-muted">
                      Open All Week
                    </p>
                    <p className="text-xs font-semibold text-foreground sm:text-[13px]">
                      Mon–Sat 9:30–7 · Sun 10–2
                    </p>
                  </div>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
