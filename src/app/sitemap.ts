import type { MetadataRoute } from "next";
import { profile, projects } from "@/data/portfolio";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? profile.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.8 })),
  ];
}
