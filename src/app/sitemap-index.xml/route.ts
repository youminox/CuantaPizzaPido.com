import { NextResponse } from "next/server";
import { getPublishedArticleIndex } from "@/lib/articles";
import { LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function GET() {
  const published = getPublishedArticleIndex();
  const latestTrans =
    published
      .filter((a) => a.type === "transactional")
      .map((a) => a.releaseAt)
      .sort()
      .pop() || LAUNCH_DATE_ISO;
  const latestInfo =
    published
      .filter((a) => a.type === "informational")
      .map((a) => a.releaseAt)
      .sort()
      .pop() || LAUNCH_DATE_ISO;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemaps/pages.xml</loc>
    <lastmod>${LAUNCH_DATE_ISO}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/transactional.xml</loc>
    <lastmod>${latestTrans}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/informational.xml</loc>
    <lastmod>${latestInfo}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
