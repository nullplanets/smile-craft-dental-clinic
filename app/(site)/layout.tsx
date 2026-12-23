import { Suspense, type ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ClinicStructuredData } from "@/components/seo/StructuredData";
import { getPublicSettings, getPublicTreatments } from "@/lib/data";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://smilecraftdentalclinic.com";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, treatments] = await Promise.all([
    getPublicSettings(),
    getPublicTreatments(),
  ]);

  const navTreatments = treatments.map((t) => ({
    title: t.title,
    slug: t.slug,
    icon: t.icon,
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <ClinicStructuredData settings={settings} siteUrl={siteUrl} />

      <Suspense
        fallback={
          <div className="h-[76px] w-full border-b border-[#e3edf0] bg-white/90" />
        }
      >
        <SiteHeader
          treatments={navTreatments}
          phone={settings.phone}
          whatsappNumber={settings.whatsappNumber}
        />
      </Suspense>

      <main className="flex-1">{children}</main>

      <SiteFooter settings={settings} treatments={navTreatments} />
      <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />
      <MobileActionBar
        phone={settings.phone}
        whatsappNumber={settings.whatsappNumber}
      />
    </div>
  );
}
