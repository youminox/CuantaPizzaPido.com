import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { type ClusterDef, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

const PAGE_SIZE = 24;

export default function ClusterHubView({
  cluster,
  articles,
  page = 1,
}: {
  cluster: ClusterDef;
  articles: ArticleCardDTO[];
  page?: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const slice = articles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const featuredProducts = FEATURED_AMAZON_CATALOG[cluster.id] || [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: cluster.name, item: `${SITE_URL}/${cluster.id}/` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="juno-hero-stage border-b border-[#4A2618]/10 py-12 sm:py-16">
        <div className="wrap">
          <nav className="flex items-center gap-2 font-mono text-xs font-bold text-[#5A3E2E]">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias/" className="hover:underline">
              Categorías
            </Link>
            <span>/</span>
            <span className="text-[#4A2618]">{cluster.shortName}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#4A2618] px-4 py-1 font-mono text-xs font-bold uppercase text-[#E8C4AE]">
              <span>{cluster.icon}</span>
              <span>{articles.length} publicaciones activas</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#4A2618] sm:text-5xl">
              {cluster.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5A3E2E] sm:text-lg">
              {cluster.description}
            </p>
          </div>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16 space-y-14">
        {/* Articles Grid */}
        <section>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {slice.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="juno-card group flex flex-col overflow-hidden"
              >
                {art.image && (
                  <div className="aspect-[3/2] overflow-hidden bg-[#F6ECE4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#F6ECE4] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4A2618]">
                        {art.transactionalSubtype
                          ? SUBTYPE_LABELS[art.transactionalSubtype]
                          : "Guía informativa"}
                      </span>
                      <span className="font-mono text-[10px] text-[#7C5B48]">{art.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#4A2618] group-hover:text-[#D94E34]">
                      {art.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5A3E2E]">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#D94E34]">
                    Leer análisis completo →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Crawlable HTML Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Paginación de categoría"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              {Array.from({ length: totalPages }).map((_, idx) => {
                const p = idx + 1;
                const href = p === 1 ? `/${cluster.id}/` : `/${cluster.id}/?page=${p}`;
                return (
                  <Link
                    key={p}
                    href={href}
                    className={`rounded-full px-4 py-2 font-mono text-xs font-bold ${
                      p === currentPage
                        ? "bg-[#4A2618] text-white"
                        : "border border-[#D8B29C] bg-white text-[#4A2618] hover:bg-[#F6ECE4]"
                    }`}
                  >
                    {p}
                  </Link>
                );
              })}
            </nav>
          )}
        </section>

        {/* Contextual Amazon Picks for this Cluster */}
        {featuredProducts.length > 0 && (
          <section>
            <span className="eyebrow">Selección destacada en Amazon</span>
            <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
              Top productos recomendados en {cluster.shortName}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {featuredProducts.map((prod) => (
                <AmazonProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
