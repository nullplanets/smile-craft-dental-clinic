import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { getPublicDoctors, getPublicSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Smile Craft Dental Clinic in Kulavanmukku, Kuzhalmannam, Palakkad — our patient-focused approach, clinical clarity, and dedicated doctors.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, doctors] = await Promise.all([
    getPublicSettings(),
    getPublicDoctors(),
  ]);

  return (
    <>
      <PageHeroBanner
        eyebrow="About Smile Craft Dental Clinic"
        title="Thoughtful, Transparent Dental Care for Your Family."
        description="Located in Kulavanmukku, Kuzhalmannam, Palakkad, we bring attentive consultations, personalised treatment plans, and a calm clinical experience together."
        breadcrumbLabel="About Us"
      />
      <AboutSection settings={settings} showLearnMore={false} />
      <WhyChooseUsSection settings={settings} />
      <DoctorsSection doctors={doctors} />
      <AppointmentCtaSection settings={settings} />
    </>
  );
}
