import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { getPublicDoctors, getPublicSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet Dr. Ajith Unni (Oral Medicine and Radiology) and Dr. Ashwin K. Mathew (MDS Orthodontics) at Smile Craft Dental Clinic, Kuzhalmannam, Palakkad.",
  alternates: { canonical: "/doctors" },
};

export default async function DoctorsPage() {
  const [doctors, settings] = await Promise.all([
    getPublicDoctors(),
    getPublicSettings(),
  ]);

  return (
    <>
      <PageHeroBanner
        eyebrow="Clinical Team"
        title="Our Doctors"
        description="Experienced, patient-focused dental clinicians committed to careful diagnosis, clear communication, and personalised treatment planning."
        breadcrumbLabel="Our Doctors"
      />
      <DoctorsSection doctors={doctors} showHeader={false} compact />
      <AppointmentCtaSection settings={settings} />
    </>
  );
}
