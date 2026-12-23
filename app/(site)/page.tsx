import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TreatmentsGridSection } from "@/components/sections/TreatmentsGridSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { ContactLocationSection } from "@/components/sections/ContactLocationSection";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import {
  getPublicDoctors,
  getPublicGallery,
  getPublicSettings,
  getPublicTreatments,
} from "@/lib/data";

export default async function HomePage() {
  const [settings, treatments, doctors, gallery] = await Promise.all([
    getPublicSettings(),
    getPublicTreatments(),
    getPublicDoctors(),
    getPublicGallery(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <AboutSection settings={settings} showLearnMore />
      <TreatmentsGridSection treatments={treatments} />
      <WhyChooseUsSection settings={settings} />
      <DoctorsSection doctors={doctors} />
      <AppointmentCtaSection settings={settings} />

      {/* Gallery Preview Section */}
      <section className="bg-surface/60 border-t border-[#e6eff0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4e7ea] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal-deep">
              Clinic Gallery
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
              Inside Smile Craft Dental Clinic
            </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-deep hover:text-brand-green-deep transition-colors"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeInView>

          <GalleryGrid items={gallery} previewLimit={6} showFilters={false} />
        </div>
      </section>

      <ContactLocationSection settings={settings} />
    </>
  );
}
