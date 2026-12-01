import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl).toString();
  return [
    { url: url("/"), priority: 1 },
    { url: url("/archive"), priority: 0.6 },
    ...projects.map((p) => ({
      url: url(`/projects/${p.slug}`),
      priority: p.caseStudy && !p.caseStudy.draft ? 0.8 : 0.4,
    })),
  ];
}
