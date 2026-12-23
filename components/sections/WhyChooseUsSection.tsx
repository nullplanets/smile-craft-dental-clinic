import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function WhyChooseUsSection({
  settings,
}: {
  settings: WebsiteSettingsDTO;
}) {
  const { whyChooseUs } = settings;

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeInView className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green-deep">
              {whyChooseUs.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-foreground sm:text-4xl">
              {whyChooseUs.headline}
            </h2>
            <p className="text-[15.5px] leading-relaxed text-brand-muted">
              {whyChooseUs.subheadline}
            </p>
            <div className="pt-2">
              <div className="bg-brand-gradient h-1 w-20 rounded-full" aria-hidden="true" />
            </div>
          </FadeInView>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {whyChooseUs.items.map((item, idx) => (
              <FadeInView key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-[#e3eef0] bg-surface/65 p-6 transition-all duration-200 hover:border-brand-teal/40 hover:bg-white hover:shadow-card">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-teal-deep shadow-sm ring-1 ring-[#dfecef]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-[16px] font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
