import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeInView, ImageReveal } from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function AboutSection({
  settings,
  showLearnMore = true,
}: {
  settings: WebsiteSettingsDTO;
  showLearnMore?: boolean;
}) {
  const { about } = settings;

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-green/[0.045] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Layered Visual */}
          <div className="lg:col-span-5">
            <ImageReveal>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="bg-brand-gradient-soft absolute -bottom-5 -left-5 h-full w-full rounded-[30px] border border-brand-green/20"
                />
                <div className="relative overflow-hidden rounded-[26px] border border-white bg-white p-2 shadow-soft">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-surface sm:aspect-[4/4.2]">
                    <Image
                      src={about.imageUrl || "/images/about-lounge.jpg"}
                      alt="Calm, welcoming clinic reception and wellness lounge interior"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </ImageReveal>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 space-y-6">
            <FadeInView>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-deep">
                {about.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.5rem]">
                {about.headline}
              </h2>
            </FadeInView>

            <FadeInView delay={0.08} className="space-y-4">
              <p className="text-[15.5px] font-normal leading-[1.72] text-brand-muted">
                {about.description}
              </p>
              {about.secondaryDescription && (
                <p className="text-[15.5px] font-normal leading-[1.72] text-brand-muted">
                  {about.secondaryDescription}
                </p>
              )}
            </FadeInView>

            {about.highlights.length > 0 && (
              <FadeInView delay={0.14}>
                <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  {about.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-[#e6f0f2] bg-surface/75 px-4 py-3 text-[13.5px] font-semibold text-brand-charcoal transition-colors hover:border-brand-teal/35 hover:bg-white"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-xs">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </FadeInView>
            )}

            {showLearnMore && (
              <FadeInView delay={0.2} className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#c9dfe3] bg-white px-6 py-3 text-sm font-bold text-brand-teal-dark shadow-xs transition-all hover:border-brand-teal hover:bg-brand-teal-soft"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </FadeInView>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
