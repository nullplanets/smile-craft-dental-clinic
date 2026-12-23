import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { ContactLocationSection } from "@/components/sections/ContactLocationSection";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { getPublicSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Smile Craft Dental Clinic at 3, Kuthanur Road, Kulavanmukku, Kuzhalmannam, Palakkad, Kerala – 678702. Call 8089426329 or book online.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getPublicSettings();

  return (
    <>
      <PageHeroBanner
        eyebrow="Get In Touch"
        title="Contact Smile Craft Dental Clinic"
        description="Reach out for dental enquiries, directions to our clinic in Kulavanmukku, Kuzhalmannam, or to request an appointment."
        breadcrumbLabel="Contact Us"
      />
      <ContactLocationSection settings={settings} showHeader={false} />
      <AppointmentCtaSection settings={settings} />
    </>
  );
}
