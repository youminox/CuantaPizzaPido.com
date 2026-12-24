import type { Metadata } from "next";
import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Guías, Recetas y Comparativas`,
  description: `Busca por modelo de horno, piedra refractaria, cantidad de invitados o estilo de pizza en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: false, follow: true },
};

export default async function BuscadorPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const published = getPublishedArticleIndex();

  return (
    <>
      <section className="juno-hero-stage border-b border-[#4A2618]/10 py-10 sm:py-14">
        <div className="wrap">
          <nav className="flex items-center gap-2 font-mono text-xs font-bold text-[#5A3E2E]">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#4A2618]">Buscador</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
            Buscador de {SITE_DOMAIN}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#5A3E2E] sm:text-base">
            Filtra al instante entre comparativas de modelos reales en Amazon y guías de cálculo de
            pizzas y masas.
          </p>
        </div>
      </section>

      <div className="wrap py-10 sm:py-14">
        <SearchClient articles={published} initialQuery={params?.q || ""} />
      </div>
    </>
  );
}
