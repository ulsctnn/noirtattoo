import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";
const locales = ["tr", "en", "de"] as const;
const localePrefix = { tr: "", en: "/en", de: "/de" };

const pages = [
  { path: "", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/projects", changeFrequency: "weekly" as const, priority: 0.95 },
  { path: "/hizmetler", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly" as const, priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      const prefix = localePrefix[locale];
      entries.push({
        url: `${SITE_URL}${prefix}${page.path}`,
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      });
    }
  }

  return entries;
}
