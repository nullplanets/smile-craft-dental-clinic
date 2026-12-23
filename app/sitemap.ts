import type { MetadataRoute } from "next";
import { getPublicTreatments } from "@/lib/data";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://smilecraftdentalclinic.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const treatments = await getPublicTreatments();

  const staticRoutes = [
    "",
    "/about",
    "/treatments",
    "/doctors",
    "/gallery",
    "/book-appointment",
    "/contact",
    "/privacy-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority:
        route === ""
          ? 1
          : route === "/book-appointment" || route === "/treatments"
            ? 0.9
            : 0.7,
    })),
    ...treatments.map((t) => ({
      url: `${siteUrl}/treatments/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
