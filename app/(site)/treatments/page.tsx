import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { TreatmentsGridSection } from "@/components/sections/TreatmentsGridSection";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { getPublicSettings, getPublicTreatments } from "@/lib/data";

export const metadata: Metadata = {
  title: "Treatments & Services",
  description:
    "Explore dental treatments in Kuzhalmannam, Palakkad including general dentistry, root canal treatment, dental implants, teeth whitening, braces & orthodontics, extractions, cosmetic dentistry, pediatric dentistry, and gum care.",
  alternates: { canonical: "/treatments" },
};

export default async function TreatmentsPage() {
  const [settings, treatments] = await Promise.all([
    getPublicSettings(),
    getPublicTreatments(),
  ]);

  return (
    <>
      <PageHeroBanner
        eyebrow="Dental Treatments in Palakkad"
        title="Treatments & Services"
        description="From preventive consultations to specialist orthodontic alignment and restorative care, every treatment is guided by clear clinical assessment and patient comfort."
        breadcrumbLabel="Treatments"
      />
      <TreatmentsGridSection treatments={treatments} showHeader={false} />
      <AppointmentCtaSection settings={settings} />
    </>
  );
}
