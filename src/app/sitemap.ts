import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { jobs } from "@/data/jobs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    { path: "/services", priority: 0.9, freq: "monthly" as const },
    { path: "/industries", priority: 0.9, freq: "monthly" as const },
    { path: "/for-employers", priority: 0.9, freq: "monthly" as const },
    { path: "/for-candidates", priority: 0.9, freq: "monthly" as const },
    { path: "/jobs", priority: 0.9, freq: "daily" as const },
    { path: "/about", priority: 0.7, freq: "monthly" as const },
    { path: "/leadership", priority: 0.7, freq: "monthly" as const },
    { path: "/insights", priority: 0.8, freq: "weekly" as const },
    { path: "/success-stories", priority: 0.7, freq: "monthly" as const },
    { path: "/contact", priority: 0.8, freq: "monthly" as const },
    { path: "/legal/privacy", priority: 0.3, freq: "yearly" as const },
    { path: "/legal/terms", priority: 0.3, freq: "yearly" as const },
    { path: "/legal/candidate-terms", priority: 0.3, freq: "yearly" as const },
    { path: "/legal/cookies", priority: 0.3, freq: "yearly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  const jobEntries: MetadataRoute.Sitemap = jobs.map((j) => ({
    url: `${siteConfig.url}/jobs/${j.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticEntries, ...jobEntries];
}
