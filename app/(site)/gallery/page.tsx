import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/sections/PageHeroBanner";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { getPublicGallery, getPublicSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Clinic Gallery",
  description:
    "View photographs of Smile Craft Dental Clinic's reception, treatment rooms, and calm clinic environment in Kuzhalmannam, Palakkad.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [gallery, settings] = await Promise.all([
    getPublicGallery(),
    getPublicSettings(),
  ]);

  return (
    <>
      <PageHeroBanner
        eyebrow="Our Environment"
        title="Clinic Gallery"
        description="A glimpse into the calm, hygienic spaces at Smile Craft Dental Clinic in Kulavanmukku, Kuzhalmannam, Palakkad."
        breadcrumbLabel="Gallery"
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={gallery} showFilters />
        </div>
      </section>
      <AppointmentCtaSection settings={settings} />
    </>
  );
}
