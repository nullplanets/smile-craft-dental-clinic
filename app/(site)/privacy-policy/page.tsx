import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { getPublicSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Smile Craft Dental Clinic detailing how patient enquiries and online appointment request details are handled.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getPublicSettings();

  return (
    <>
      <PageHeroBanner
        eyebrow="Legal & Transparency"
        title="Privacy Policy"
        description="How Smile Craft Dental Clinic collects, uses, and protects information submitted through our website."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-[15px] leading-relaxed text-brand-muted">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When you submit an appointment request through our website, we
              collect only the details you provide: your name, mobile number,
              optional email address, selected treatment, optional preferred
              doctor, preferred appointment date and time, and any optional
              message you share regarding your consultation.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
              2. How We Use Your Information
            </h2>
            <p className="mt-3">
              Information submitted on this website is used solely to review,
              coordinate, confirm, reschedule, or follow up on your dental
              appointment request, and to respond to your enquiries.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
              3. Notifications &amp; Third-Party Services
            </h2>
            <p className="mt-3">
              To process appointment requests efficiently, we may deliver
              transactional notifications via email (using configured SMTP mail
              services) and official WhatsApp Business Cloud API messaging. We
              do not sell, rent, or trade your personal contact information to
              marketing third parties.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
              4. Data Security
            </h2>
            <p className="mt-3">
              We apply reasonable technical and administrative safeguards,
              including authenticated access controls and encrypted session
              cookies for our clinic dashboard, to protect appointment records
              from unauthorised access. Please avoid sharing sensitive medical
              records or diagnostic files through the general appointment
              message box.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
              5. Contact Us Regarding Your Data
            </h2>
            <p className="mt-3">
              If you would like to update or request removal of your appointment
              request details, please contact {settings.businessName}:
            </p>
            <div className="mt-4 rounded-2xl border border-[#e2ecef] bg-surface p-5 text-sm text-brand-charcoal space-y-1">
              <p className="font-semibold text-foreground">
                {settings.businessName}
              </p>
              <p>{settings.fullAddress}</p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${settings.phone}`}
                  className="font-medium text-brand-teal-deep hover:underline"
                >
                  {settings.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${settings.email}`}
                  className="font-medium text-brand-teal-deep hover:underline"
                >
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          <p className="border-t border-[#e7f0f2] pt-6 text-xs text-brand-muted">
            Last updated: December 2026. This policy may be updated as clinic
            services or digital tools evolve.
          </p>
        </div>
      </section>
    </>
  );
}
