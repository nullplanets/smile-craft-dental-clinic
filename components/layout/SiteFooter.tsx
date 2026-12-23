import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { TreatmentDTO, WebsiteSettingsDTO } from "@/types";

function SocialIcon({ name }: { name: "instagram" | "facebook" | "youtube" | "linkedin" }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface SiteFooterProps {
  settings: WebsiteSettingsDTO;
  treatments: Pick<TreatmentDTO, "title" | "slug">[];
}

export function SiteFooter({ settings, treatments }: SiteFooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to know more about your dental services."
  );

  const socials = [
    { key: "instagram" as const, url: settings.socialLinks.instagram, label: "Instagram" },
    { key: "facebook" as const, url: settings.socialLinks.facebook, label: "Facebook" },
    { key: "youtube" as const, url: settings.socialLinks.youtube, label: "YouTube" },
    { key: "linkedin" as const, url: settings.socialLinks.linkedin, label: "LinkedIn" },
  ].filter((s) => Boolean(s.url));

  const year = 2026;

  return (
    <footer className="border-t border-[#d8e6e9] bg-[#f2f8f8] pb-20 lg:pb-0">
      {/* Signature brand accent top hairline */}
      <div className="bg-brand-gradient h-1.5 w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Smile Craft Dental Clinic">
              <BrandLogo variant="stacked" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
              {settings.footer.description}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d6e7c4] bg-brand-green-soft px-4 py-2 text-xs font-semibold text-brand-green-deep transition-colors hover:bg-[#e7f3d5]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Clinic</span>
              </a>
              <a
                href={settings.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe3e7] bg-white px-4 py-2 text-xs font-semibold text-brand-teal-deep transition-colors hover:bg-brand-teal-soft"
              >
                <span>Google Profile</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            {socials.length > 0 && (
              <div className="flex items-center gap-2 pt-1">
                {socials.map(({ key, url, label }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e6e9] bg-white text-brand-charcoal transition-colors hover:border-brand-teal hover:text-brand-teal-deep"
                  >
                    <SocialIcon name={key} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal-deep mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-muted">
              <li>
                <Link href="/" className="hover:text-brand-teal-deep transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-teal-deep transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="hover:text-brand-teal-deep transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-brand-teal-deep transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-teal-deep transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/book-appointment" className="hover:text-brand-teal-deep transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-teal-deep transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-brand-teal-deep transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal-deep mb-4">
              Our Treatments
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-muted">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="hover:text-brand-teal-deep transition-colors"
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal-deep mb-4">
                Visit &amp; Contact
              </h3>
              <ul className="space-y-3 text-sm text-brand-muted">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-teal mt-0.5" />
                  <span className="leading-relaxed">
                    {settings.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-brand-teal" />
                  <a
                    href={`tel:${settings.phone}`}
                    className="font-medium text-foreground hover:text-brand-teal-deep transition-colors"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-brand-teal" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="break-all hover:text-brand-teal-deep transition-colors"
                  >
                    {settings.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#dfecef] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-green-deep mb-2.5">
                <Clock className="h-3.5 w-3.5" />
                <span>Working Hours</span>
              </div>
              <div className="space-y-1.5 text-xs text-brand-muted">
                {settings.workingHours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-medium text-brand-charcoal">
                      {entry.days}
                    </span>
                    <span className="shrink-0">{entry.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#dde9ec] pt-6 text-xs text-brand-muted sm:flex-row">
          <p className="font-medium">
            © {year} {settings.footer.copyrightText || "Smile Craft Dental Clinic. All rights reserved."}
          </p>
          <p className="font-medium">
            Designed and Developed by{" "}
            <a
              href="https://nullplanets.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-teal-deep hover:text-brand-green-deep transition-colors underline decoration-[#bcd9dd] underline-offset-4"
            >
              NullPlanets Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
