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
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <div className="lg:col-span-5">
            <ImageReveal>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-4 h-full w-full rounded-[28px] border border-brand-green/25 bg-brand-green-soft/50"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-surface shadow-soft sm:aspect-[4/4]">
                  <Image
                    src={about.imageUrl || "/images/about-lounge.jpg"}
                    alt="Calm, welcoming clinic reception and wellness lounge interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 space-y-6">
            <FadeInView>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal-deep">
                {about.eyebrow}
              </p>
              <h2 className="font-serif mt-3 text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-foreground sm:text-4xl">
                {about.headline}
              </h2>
            </FadeInView>

            <FadeInView delay={0.08} className="space-y-4">
              <p className="text-[15.5px] leading-relaxed text-brand-muted">
                {about.description}
              </p>
              {about.secondaryDescription && (
                <p className="text-[15.5px] leading-relaxed text-brand-muted">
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
                      className="flex items-start gap-2.5 text-sm font-medium text-brand-charcoal"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-teal-soft text-brand-teal-deep">
                        <Check className="h-3 w-3" strokeWidth={2.6} />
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
                  className="group inline-flex items-center gap-2 rounded-full border border-[#cce2e5] bg-surface px-6 py-3 text-sm font-semibold text-brand-teal-dark transition-all hover:border-brand-teal hover:bg-brand-teal-soft"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </FadeInView>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
