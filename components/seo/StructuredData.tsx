import type { WebsiteSettingsDTO } from "@/types";

export function ClinicStructuredData({
  settings,
  siteUrl,
}: {
  settings: WebsiteSettingsDTO;
  siteUrl: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
    "@id": `${siteUrl}/#clinic`,
    name: settings.businessName,
    description: settings.seo.defaultDescription,
    url: siteUrl,
    telephone: `+91-${settings.phone}`,
    email: settings.email,
    image: `${siteUrl}/images/hero-clinic.jpg`,
    logo: `${siteUrl}/images/logo.png`,
    sameAs: [
      settings.googleBusinessUrl,
      settings.socialLinks.instagram,
      settings.socialLinks.facebook,
      settings.socialLinks.youtube,
      settings.socialLinks.linkedin,
    ].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      streetAddress: "3, Kuthanur Road, Kulavanmukku",
      addressLocality: "Kuzhalmannam, Palakkad",
      addressRegion: "Kerala",
      postalCode: "678702",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "14:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
