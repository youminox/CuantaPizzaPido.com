"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function SearchClient({
  articles,
  initialQuery = "",
}: {
  articles: ArticleCardDTO[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [clusterFilter, setClusterFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "transactional" | "informational">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles
      .filter((a) => {
        if (clusterFilter !== "all" && a.cluster !== clusterFilter) return false;
        if (typeFilter !== "all" && a.type !== typeFilter) return false;
        if (!q) return true;
        return (
          a.title.toLowerCase().includes(q) ||
          a.primaryKeyword.toLowerCase().includes(q) ||
          a.metaDescription.toLowerCase().includes(q)
        );
      })
      .slice(0, 48);
  }, [articles, query, clusterFilter, typeFilter]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-[#E4D2C3] bg-white p-5 shadow-sm sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="cpp-search-input" className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
              Buscar modelo, receta, evento o utensilio
            </label>
            <input
              id="cpp-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej: Ooni Koda 16, G3 Ferrari, cumpleaños, cordierita, Detroit..."
              className="mt-1.5 w-full rounded-2xl border border-[#D8B29C] bg-[#FAF2EA] px-4 py-2.5 text-sm font-medium text-[#4A2618] placeholder-[#7C5B48] focus:border-[#D94E34] focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="cpp-cluster-filter" className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
              Categoría
            </label>
            <select
              id="cpp-cluster-filter"
              value={clusterFilter}
              onChange={(e) => setClusterFilter(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-[#D8B29C] bg-[#FAF2EA] px-3.5 py-2.5 text-sm font-bold text-[#4A2618]"
            >
              <option value="all">Todas las categorías (7)</option>
              {CLUSTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cpp-type-filter" className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
              Tipo
            </label>
            <select
              id="cpp-type-filter"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as "all" | "transactional" | "informational")}
              className="mt-1.5 w-full rounded-2xl border border-[#D8B29C] bg-[#FAF2EA] px-3.5 py-2.5 text-sm font-bold text-[#4A2618]"
            >
              <option value="all">Todos</option>
              <option value="transactional">Comparativas</option>
              <option value="informational">Guías</option>
            </select>
          </div>
        </div>

        <p className="mt-3 font-mono text-xs text-[#7C5B48]">
          Mostrando <strong>{filtered.length}</strong> de {articles.length} publicaciones activas.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="juno-card flex flex-col justify-between p-5"
          >
            <div>
              <span className="rounded-full bg-[#F6ECE4] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4A2618]">
                {art.transactionalSubtype
                  ? SUBTYPE_LABELS[art.transactionalSubtype]
                  : "Guía informativa"}
              </span>
              <h2 className="mt-2.5 font-display text-base font-extrabold leading-snug text-[#4A2618]">
                {art.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#5A3E2E]">{art.metaDescription}</p>
            </div>
            <span className="mt-4 font-mono text-[11px] font-bold text-[#D94E34]">
              Leer ahora →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
