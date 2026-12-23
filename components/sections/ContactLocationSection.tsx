import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { WebsiteSettingsDTO } from "@/types";

export function ContactLocationSection({
  settings,
  showHeader = true,
}: {
  settings: WebsiteSettingsDTO;
  showHeader?: boolean;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like directions or appointment details."
  );

  return (
    <section className="border-t border-[#e6eff0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <FadeInView className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4e7ea] bg-surface px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-teal-deep">
              Contact &amp; Location
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]">
              Visit Smile Craft Dental Clinic
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-brand-muted">
              Conveniently located on Kuthanur Road, Kulavanmukku, Kuzhalmannam,
              Palakkad.
            </p>
          </FadeInView>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <FadeInView className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#dcebed] bg-surface p-7 shadow-card sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal-deep shadow-sm ring-1 ring-[#dfecef]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Clinic Address
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                      {settings.addressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal-deep shadow-sm ring-1 ring-[#dfecef]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Contact Number
                    </h3>
                    <a
                      href={`tel:${settings.phone}`}
                      className="mt-1 block text-base font-semibold text-brand-teal-deep hover:underline"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal-deep shadow-sm ring-1 ring-[#dfecef]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Email</h3>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-1 block break-all text-sm font-medium text-brand-muted hover:text-brand-teal-deep transition-colors"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep ring-1 ring-[#dcebc2]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="w-full">
                    <h3 className="text-sm font-bold text-foreground">
                      Working Hours
                    </h3>
                    <div className="mt-2 space-y-1.5 text-sm text-brand-muted">
                      {settings.workingHours.map((entry) => (
                        <div
                          key={entry.days}
                          className="flex items-center justify-between gap-3"
                        >
                          <span className="font-medium text-brand-charcoal">
                            {entry.days}
                          </span>
                          <span>{entry.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={settings.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gradient bg-brand-gradient-hover inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d1e6b6] bg-brand-green-soft px-5 py-3 text-sm font-semibold text-brand-green-deep transition-colors hover:bg-[#e7f3d5]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </FadeInView>

          {/* Google Maps Embed */}
          <FadeInView delay={0.08} className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[28px] border border-[#dcebed] bg-surface shadow-card">
              <iframe
                title="Smile Craft Dental Clinic location on Google Maps"
                src={settings.googleMapsEmbedUrl}
                className="h-full min-h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={settings.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#dfecef] bg-white/95 px-4 py-2 text-xs font-semibold text-brand-teal-deep shadow-md backdrop-blur-sm transition-colors hover:bg-brand-teal-soft"
              >
                <span>Open Google Business Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
