import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Pizzas y Hornos`,
  description: `Explora todas las guías prácticas de cálculo de pizzas, recetas de masa y comparativas de hornos, piedras y utensilios activas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

const PAGE_SIZE = 24;

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const pageNum = Math.max(1, Number(params?.page || 1) || 1);
  const published = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const currentPage = Math.min(pageNum, totalPages);
  const slice = published.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <>
      <section className="juno-hero-stage border-b border-[#4A2618]/10 py-12 sm:py-16">
        <div className="wrap">
          <nav className="flex items-center gap-2 font-mono text-xs font-bold text-[#5A3E2E]">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#4A2618]">Guías y Comparativas</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#4A2618] sm:text-5xl">
            Biblioteca de Guías y Comparativas ({published.length})
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5A3E2E]">
            Navega por las 7 especialidades de {SITE_DOMAIN} o explora los análisis y tutoriales
            activos página a página.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="rounded-full bg-[#F6ECE4] px-4 py-2 text-xs font-extrabold text-[#4A2618] shadow-sm transition-colors hover:bg-[#4A2618] hover:text-white"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16">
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
                  <span className="rounded-full bg-[#F6ECE4] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4A2618]">
                    {art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía informativa"}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#4A2618] group-hover:text-[#D94E34]">
                    {art.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs text-[#5A3E2E]">{art.metaDescription}</p>
                </div>
                <span className="mt-4 font-mono text-xs font-bold text-[#D94E34]">
                  Leer completo →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación de guías"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              return (
                <Link
                  key={p}
                  href={p === 1 ? "/guias/" : `/guias/?page=${p}`}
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
      </div>
    </>
  );
}
