import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { WebsiteSettingsDTO } from "@/types";

export function AppointmentCtaSection({
  settings,
}: {
  settings: WebsiteSettingsDTO;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to book a dental consultation."
  );

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="bg-brand-gradient relative overflow-hidden rounded-[34px] px-6 py-16 text-center text-white shadow-[0_32px_72px_-26px_rgba(8,144,160,0.5)] sm:px-12 lg:py-20">
            {/* Subtle layered geometric ring accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15 bg-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-white/15 bg-white/[0.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-1/4 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-white/[0.06] blur-2xl"
            />

            <div className="relative mx-auto max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xs">
                Online Appointment Request
              </span>
              <h2 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] sm:text-4xl lg:text-[2.7rem]">
                {settings.cta.headline}
              </h2>
              <p className="mx-auto max-w-xl text-[15.5px] font-medium leading-relaxed text-white/92 sm:text-[17px]">
                {settings.cta.description}
              </p>
              <div className="flex flex-col items-center justify-center gap-3.5 pt-4 sm:flex-row">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-teal-dark shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4fbfb] active:scale-[0.98] sm:w-auto"
                >
                  <CalendarCheck className="h-4 w-4 text-brand-teal" />
                  <span>{settings.cta.buttonLabel}</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/12 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/22 active:scale-[0.98] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
