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
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-brand-teal/[0.045] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeInView className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-deep">
              {whyChooseUs.eyebrow}
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-4xl">
              {whyChooseUs.headline}
            </h2>
            <p className="text-[15.5px] font-normal leading-relaxed text-brand-muted">
              {whyChooseUs.subheadline}
            </p>
            <div className="pt-1">
              <div
                className="bg-brand-gradient h-1.5 w-20 rounded-full"
                aria-hidden="true"
              />
            </div>
          </FadeInView>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {whyChooseUs.items.map((item, idx) => (
              <FadeInView key={item.title} delay={idx * 0.05}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e0ecef] bg-surface/65 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/40 hover:bg-white hover:shadow-soft">
                  <div
                    aria-hidden="true"
                    className="bg-brand-gradient absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal-soft to-brand-green-soft text-brand-teal-deep ring-1 ring-[#d7e8eb] transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.01em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-normal leading-relaxed text-brand-muted">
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
