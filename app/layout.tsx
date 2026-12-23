import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppMotionProvider } from "@/components/ui/MotionPrimitives";
import { CLINIC_CONSTANTS } from "@/lib/defaults";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://smilecraftdentalclinic.com";

export const viewport: Viewport = {
  themeColor: "#0890A0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${CLINIC_CONSTANTS.businessName} | Dental Clinic in Kuzhalmannam, Palakkad`,
    template: `%s | ${CLINIC_CONSTANTS.businessName}`,
  },
  description:
    "Visit Smile Craft Dental Clinic in Kulavanmukku, Kuzhalmannam, Palakkad for professional dental care, root canal treatment, braces & orthodontics, implants, teeth whitening, and family dentistry.",
  keywords: [
    "Dental Clinic in Kuzhalmannam",
    "Dentist in Kuzhalmannam",
    "Dental Clinic in Palakkad",
    "Best Dental Clinic in Palakkad",
    "Dental Treatments in Palakkad",
    "Smile Craft Dental Clinic",
    "Orthodontist Kuzhalmannam",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_CONSTANTS.businessName,
    title: `${CLINIC_CONSTANTS.businessName} | Dental Clinic in Kuzhalmannam, Palakkad`,
    description:
      "Personalised, patient-focused dental care in Kulavanmukku, Kuzhalmannam, Palakkad.",
    images: [{ url: "/images/hero-clinic.jpg", width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CLINIC_CONSTANTS.businessName} | Kuzhalmannam, Palakkad`,
    description:
      "Personalised dental treatments, root canal care, braces, implants, and consultations in Palakkad.",
    images: ["/images/hero-clinic.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-brand-teal-soft selection:text-brand-teal-dark">
        <AppMotionProvider>{children}</AppMotionProvider>
      </body>
    </html>
  );
}
