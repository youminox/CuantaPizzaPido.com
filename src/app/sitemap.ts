import type { MetadataRoute } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedArticleIndex();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/calculadora/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/guias/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 0.8 },
    ...CLUSTERS.map((c) => ({
      url: `${SITE_URL}/${c.id}/`,
      lastModified: LAUNCH_DATE_ISO,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    { url: `${SITE_URL}/sobre-nosotros/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/aviso-de-afiliados/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/politica-de-privacidad/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terminos-y-condiciones/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/aviso-legal/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articleEntries: MetadataRoute.Sitemap = published.map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.releaseAt,
    changeFrequency: a.type === "transactional" ? "weekly" : "monthly",
    priority: a.requiresImage ? 0.9 : a.type === "transactional" ? 0.8 : 0.75,
  }));

  return [...staticPages, ...articleEntries];
}
