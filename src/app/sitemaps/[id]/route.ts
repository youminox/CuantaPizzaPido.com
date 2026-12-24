import { NextResponse } from "next/server";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return [{ id: "pages.xml" }, { id: "transactional.xml" }, { id: "informational.xml" }];
}

function renderUrlSet(entries: Array<{ loc: string; lastmod: string; priority: string; freq: string }>) {
  const body = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.freq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const clean = id.replace(/\.xml$/i, "");
  const published = getPublishedArticleIndex();

  if (clean === "pages") {
    const staticEntries = [
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0", freq: "daily" },
      { loc: `${SITE_URL}/calculadora/`, lastmod: LAUNCH_DATE_ISO, priority: "0.9", freq: "weekly" },
      { loc: `${SITE_URL}/guias/`, lastmod: LAUNCH_DATE_ISO, priority: "0.8", freq: "daily" },
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/${c.id}/`,
        lastmod: LAUNCH_DATE_ISO,
        priority: "0.85",
        freq: "daily",
      })),
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, priority: "0.5", freq: "monthly" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6", freq: "monthly" },
      { loc: `${SITE_URL}/aviso-de-afiliados/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4", freq: "monthly" },
      { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3", freq: "yearly" },
      { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3", freq: "yearly" },
      { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, priority: "0.3", freq: "yearly" },
    ];
    return new NextResponse(renderUrlSet(staticEntries), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  if (clean === "transactional") {
    const entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        priority: a.requiresImage ? "0.9" : "0.8",
        freq: "weekly",
      }));
    return new NextResponse(renderUrlSet(entries), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  if (clean === "informational") {
    const entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        priority: "0.75",
        freq: "monthly",
      }));
    return new NextResponse(renderUrlSet(entries), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  return new NextResponse("Not Found", { status: 404 });
}
