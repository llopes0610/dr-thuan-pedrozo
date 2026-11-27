import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { areas } from "@/lib/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...areas.map((a) => ({
      url: `${site.url}/areas/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: a.featured ? 0.9 : 0.7,
    })),
    { url: `${site.url}/sobre`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/contato`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
