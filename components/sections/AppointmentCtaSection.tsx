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
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="bg-brand-gradient relative overflow-hidden rounded-[32px] px-6 py-14 text-center text-white shadow-[0_28px_64px_-24px_rgba(8,144,160,0.45)] sm:px-12 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative mx-auto max-w-2xl space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                Online Appointment Request
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-[2.6rem]">
                {settings.cta.headline}
              </h2>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90">
                {settings.cta.description}
              </p>
              <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-teal-dark shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#f4fbfb] sm:w-auto"
                >
                  <CalendarCheck className="h-4 w-4 text-brand-teal" />
                  <span>{settings.cta.buttonLabel}</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:w-auto"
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
