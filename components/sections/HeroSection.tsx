import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { HeroReveal } from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function HeroSection({ settings }: { settings: WebsiteSettingsDTO }) {
  const { hero } = settings;

  return (
    <section className="bg-hero-wash relative overflow-hidden border-b border-[#e4eff0]">
      {/* Delicate architectural grid + soft ambient orbs */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-brand-teal/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-16 h-[24rem] w-[24rem] rounded-full bg-brand-green/[0.08] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <HeroReveal delay={0}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#cfe5e8] bg-white/95 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-brand-teal-deep shadow-xs backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-brand-gradient"
                  aria-hidden="true"
                />
                {hero.eyebrow}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.07}>
              <h1 className="text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.4rem]">
                {hero.headline.includes("Expert Care") ? (
                  <>
                    Your Smile Deserves{" "}
                    <span className="text-brand-gradient">Expert Care.</span>
                  </>
                ) : (
                  hero.headline
                )}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <p className="max-w-xl text-[15.5px] font-normal leading-[1.7] text-brand-muted sm:text-[17px]">
                {hero.subheadline}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/book-appointment"
                  className="bg-brand-gradient bg-brand-gradient-hover shadow-brand-glow inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{hero.primaryCtaLabel}</span>
                </Link>
                <Link
                  href="/treatments"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#c9dfe3] bg-white px-7 py-3.5 text-sm font-semibold text-brand-teal-dark shadow-xs transition-all duration-200 hover:border-brand-teal hover:bg-brand-teal-soft/70 active:scale-[0.98]"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </HeroReveal>

            {/* Trust Indicators (real factual values only) */}
            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e1edef] pt-6">
                {hero.trustIndicators.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-brand-charcoal"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-deep">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          {/* Framed Architectural Visual Composition */}
          <div className="lg:col-span-6">
            <HeroReveal delay={0.12} yOffset={24} className="relative">
              {/* Layered soft offset backdrop */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 bottom-6 left-6 rounded-[32px] bg-gradient-to-br from-brand-teal/15 via-transparent to-brand-green/15"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-brand-green/[0.08] via-transparent to-brand-teal/[0.1] blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[30px] border border-white/90 bg-white p-2.5 shadow-[0_32px_72px_-26px_rgba(8,82,92,0.26)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-surface">
                  <Image
                    src={hero.imageUrl || "/images/hero-clinic.jpg"}
                    alt="Serene modern dental consultation suite at Smile Craft Dental Clinic"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102428]/20 to-transparent"
                  />
                </div>
              </div>

              {/* Floating info dock (real clinic hours & location) */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:absolute lg:-bottom-6 lg:left-6 lg:right-6 lg:mt-0 lg:flex lg:items-center lg:justify-between lg:gap-4 lg:rounded-2xl lg:border lg:border-white/90 lg:bg-white/95 lg:px-5 lg:py-4 lg:shadow-soft lg:backdrop-blur-md">
                <div className="flex items-center gap-3 rounded-2xl border border-[#dfecef] bg-white px-4 py-3 shadow-card lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-muted">
                      Location
                    </p>
                    <p className="truncate text-[13px] font-bold text-foreground">
                      Kulavanmukku, Kuzhalmannam
                    </p>
                  </div>
                </div>

                <div
                  className="hidden h-9 w-px bg-[#e1edef] lg:block"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3 rounded-2xl border border-[#dfecef] bg-white px-4 py-3 shadow-card lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-muted">
                      Clinic Hours
                    </p>
                    <p className="text-[13px] font-bold text-foreground">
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
