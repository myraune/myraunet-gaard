import type { MetadataRoute } from "next";
import { allPages, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-26");
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...allPages.map((page) => ({
      url: `${site.url}${page.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: ["/lokaler", "/bryllup", "/selskap", "/kontakt"].includes(page.href) ? 0.9 : 0.7,
    })),
  ];
}
