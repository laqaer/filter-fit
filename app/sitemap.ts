import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

const homePageSourceUpdated = "2026-12-12";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeUpdated = guides.reduce(
    (newest, guide) => (guide.updated > newest ? guide.updated : newest),
    homePageSourceUpdated,
  );

  return [
    {
      url: site.url,
      lastModified: homeUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/about`,
      lastModified: "2026-11-27",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/privacy`,
      lastModified: "2026-11-27",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...["/aprilaire-filter-lookup", "/levoit-replacement-filters"].map(path => ({
      url: site.url + path, lastModified: "2026-12-12", changeFrequency: "monthly" as const, priority: 0.8,
    })),
    ...guides.map((guide) => ({
      url: `${site.url}${guide.href}`,
      lastModified: guide.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
