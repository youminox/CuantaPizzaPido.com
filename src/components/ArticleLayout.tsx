import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyHeading(text: string, idx: number): string {
  const clean = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return clean || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(article.type === "transactional" && article.requiresImage && article.image);
  const fallbackClusterProducts =
    FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["hornos-pizza-exterior"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0 && article.type === "transactional") {
    tocItems.push({
      id: "analisis-modelos",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Análisis de modelos recomendados",
    });
  }
  for (let i = 0; i < (article.sections || []).length; i++) {
    const sec = article.sections[i];
    if ((sec.level || 2) === 2) {
      tocItems.push({ id: sec.id || slugifyHeading(sec.heading, i), label: sec.heading });
    }
  }
  if (article.buyersGuide) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  // Safe JSON-LD (BreadcrumbList + Article + optional ItemList for transactional lists; NEVER fake AggregateRating or spammy FAQPage)
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: cluster.shortName, item: `${SITE_URL}/${cluster.id}/` },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      ...(hasPhoto && article.image
        ? {
            image: [`${SITE_URL}${article.image}`],
          }
        : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.fullName,
        alternateName: LEGAL_OWNER.publicName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length > 0) {
    graph.push({
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  const schemaJson = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      {/* ARTICLE HEADER: Dual-Template Engine (With Photo vs Clean Juno Typographic Header) */}
      <section className={hasPhoto ? "juno-hero-stage border-b border-[#4A2618]/10 py-10 sm:py-14" : "juno-espresso-stage border-b border-white/10 py-10 sm:py-14"}>
        <div className="wrap relative z-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Migas de pan"
            className={`flex flex-wrap items-center gap-2 font-mono text-xs font-bold ${
              hasPhoto ? "text-[#5A3E2E]" : "text-[#E8C4AE]"
            }`}
          >
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <Link href={`/${cluster.id}/`} className="hover:underline">
              {cluster.shortName}
            </Link>
            <span>/</span>
            <span className={hasPhoto ? "text-[#4A2618]" : "text-white"}>Artículo</span>
          </nav>

          <div className={`mt-6 grid gap-8 ${hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                    hasPhoto
                      ? "bg-[#4A2618] text-white"
                      : "bg-[#E8C4AE]/20 text-[#E8C4AE]"
                  }`}
                >
                  <span>{cluster.icon}</span>
                  <span>{cluster.shortName}</span>
                </span>
                {article.transactionalSubtype && (
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase ${
                      hasPhoto
                        ? "bg-white/80 text-[#D94E34]"
                        : "bg-[#D94E34] text-white"
                    }`}
                  >
                    {SUBTYPE_LABELS[article.transactionalSubtype]}
                  </span>
                )}
                {!isPublished && (
                  <span className="rounded-full bg-amber-500/20 px-3 py-1 font-mono text-[11px] font-bold text-amber-200">
                    Programado: {article.releaseAt}
                  </span>
                )}
              </div>

              <h1
                className={`mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.7rem] lg:leading-[1.08] ${
                  hasPhoto ? "text-[#4A2618]" : "text-white"
                }`}
              >
                {article.title}
              </h1>

              <p
                className={`mt-4 text-base leading-relaxed sm:text-lg ${
                  hasPhoto ? "text-[#5A3E2E]" : "text-[#F6ECE4]/85"
                }`}
              >
                {article.metaDescription}
              </p>

              <div
                className={`mt-5 flex flex-wrap items-center gap-4 font-mono text-xs ${
                  hasPhoto ? "text-[#5A3E2E]" : "text-[#E8C4AE]"
                }`}
              >
                <span>
                  Por{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="font-bold underline underline-offset-4"
                  >
                    Equipo {SITE_DOMAIN}
                  </Link>
                </span>
                <span>·</span>
                <time dateTime={article.releaseAt}>Actualizado: {article.releaseAt}</time>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>

              {article.specsBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    article.specsBadge.tempSpec,
                    article.specsBadge.sizeSpec,
                    article.specsBadge.fuelOrMaterialSpec,
                  ]
                    .filter(Boolean)
                    .map((spec) => (
                      <span
                        key={spec}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                          hasPhoto
                            ? "border border-[#4A2618]/15 bg-[#F6ECE4] text-[#4A2618]"
                            : "border border-white/15 bg-white/10 text-white"
                        }`}
                      >
                        {spec}
                      </span>
                    ))}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-[2rem] border-4 border-white bg-[#FAF2EA] shadow-[0_24px_50px_-20px_rgba(74,38,24,0.38)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-auto w-full object-cover"
                  />
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="wrap py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* MAIN EDITORIAL COLUMN */}
          <article className="space-y-9 lg:col-span-8">
            {/* Affiliate Disclosure (Google & Amazon compliance near top) */}
            <div className="rounded-2xl border border-[#E4D2C3] bg-[#F6ECE4] px-4 py-3 text-xs leading-relaxed text-[#5A3E2E]">
              <strong>Transparencia editorial:</strong> En {SITE_DOMAIN} analizamos productos reales
              de Amazon España y Amazon USA/Latam de forma independiente. Algunos enlaces son de
              afiliado (sin coste extra para ti).{" "}
              <Link href="/aviso-de-afiliados/" className="font-bold underline">
                Ver metodología y aviso
              </Link>
              .
            </div>

            {/* Direct Answer / Quick Verdict Box (Featured Snippets & AI Overviews) */}
            <section className="rounded-3xl border-2 border-[#D94E34]/25 bg-white p-6 shadow-sm">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34]">
                {article.type === "transactional"
                  ? "Veredicto rápido y puntos clave"
                  : "Respuesta directa"}
              </p>
              <div
                className="article-prose mt-3 text-[#4A2618]"
                dangerouslySetInnerHTML={{ __html: article.directAnswer }}
              />
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <nav
                aria-label="Índice de contenidos"
                className="rounded-3xl border border-[#E4D2C3] bg-white p-5 lg:hidden"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C5B48]">
                  En esta guía
                </p>
                <ol className="mt-3 space-y-2 text-sm font-semibold text-[#4A2618]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#D94E34]">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Above-the-fold Comparison Table */}
            {article.comparisonTable && (
              <section id="tabla-comparativa" className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-2xl font-black text-[#4A2618]">
                  {article.comparisonTable.caption || "Tabla comparativa rápida"}
                </h2>
                <div className="overflow-x-auto rounded-3xl border border-[#E4D2C3] bg-white shadow-sm">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead className="bg-[#4A2618] text-white">
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE1D4]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 0 ? "bg-white" : "bg-[#FAF2EA]/65"}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0 ? "font-bold text-[#4A2618]" : "text-[#5A3E2E]"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Transactional Product Reviews Block */}
            {article.type === "transactional" && article.products && article.products.length > 0 && (
              <section id="analisis-modelos" className="scroll-mt-24 space-y-6">
                <h2 className="font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
                  {article.transactionalSubtype === "single-product"
                    ? "Análisis detallado y modelos alternativos en Amazon"
                    : "Los mejores modelos reales analizados en Amazon"}
                </h2>

                <div className="space-y-6">
                  {article.products.map((prod, idx) => (
                    <div
                      key={prod.name}
                      className="rounded-3xl border border-[#E4D2C3] bg-white p-6 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#F6ECE4] px-3 py-1 font-mono text-xs font-bold text-[#4A2618]">
                          #{idx + 1} · {prod.badge || "Recomendado"}
                        </span>
                        {prod.priceRange && (
                          <span className="font-mono text-xs font-bold text-[#D94E34]">
                            Rango orientativo: {prod.priceRange}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-xl font-black text-[#4A2618] sm:text-2xl">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#7C5B48]">
                        Ideal para: {prod.bestFor}
                      </p>

                      {prod.keySpecs?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {prod.keySpecs.map((sp) => (
                            <span
                              key={sp}
                              className="rounded-full border border-[#E4D2C3] bg-[#FAF2EA] px-3 py-1 font-mono text-[11px] font-semibold text-[#4A2618]"
                            >
                              {sp}
                            </span>
                          ))}
                        </div>
                      )}

                      <div
                        className="article-prose mt-4"
                        dangerouslySetInnerHTML={{ __html: prod.analysis }}
                      />

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl bg-[#EEF5EE] p-4">
                          <p className="font-mono text-[11px] font-bold uppercase text-[#2F5B34]">
                            ✓ Puntos fuertes
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#28452C]">
                            {(prod.pros || []).map((p) => (
                              <li key={p}>• {p}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-2xl bg-[#FDF0EC] p-4">
                          <p className="font-mono text-[11px] font-bold uppercase text-[#A4321E]">
                            ✕ Aspectos mejorables
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#6B261A]">
                            {(prod.cons || []).map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-5 border-t border-[#EFE1D4] pt-4">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={prod.asinES}
                          asinUS={prod.asinUS}
                          label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                          showRegionToggle
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Main Editorial Sections */}
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading, idx);
              const HeadingTag = sec.level === 3 ? "h3" : "h2";
              return (
                <section key={secId + idx} id={secId} className="scroll-mt-24 space-y-4">
                  <HeadingTag
                    className={
                      sec.level === 3
                        ? "font-display text-xl font-extrabold text-[#4A2618]"
                        : "font-display text-2xl font-black text-[#4A2618] sm:text-[1.75rem]"
                    }
                  >
                    {sec.heading}
                  </HeadingTag>

                  <div className="article-prose">
                    {(sec.paragraphs || []).map((p, pIdx) => (
                      <p key={pIdx} dangerouslySetInnerHTML={{ __html: p }} />
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-2xl border border-[#E4D2C3] bg-white p-5 text-sm text-[#4F3426]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D94E34]" />
                          <span dangerouslySetInnerHTML={{ __html: b }} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-3xl border border-[#E4D2C3] bg-white shadow-sm">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        {sec.table.caption && (
                          <caption className="bg-[#F6ECE4] px-4 py-2.5 text-left font-mono text-xs font-bold text-[#4A2618]">
                            {sec.table.caption}
                          </caption>
                        )}
                        <thead className="bg-[#4A2618] text-white">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 font-display text-xs font-extrabold uppercase">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EFE1D4]">
                          {sec.table.rows.map((r, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#FAF2EA]/60"}>
                              {r.map((c, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[#4A2618]" : "text-[#5A3E2E]"}`}
                                >
                                  {c}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.callout && (
                    <aside className="rounded-2xl border-l-4 border-[#D94E34] bg-[#F6ECE4] p-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34]">
                        💡 {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A2618]">
                        {sec.callout.text}
                      </p>
                    </aside>
                  )}
                </section>
              );
            })}

            {/* Contextual Amazon Recommendation on Informational Pages (Mandatory >= 1 per page) */}
            {article.type === "informational" && (
              <section className="space-y-4 rounded-3xl border-2 border-[#E8C4AE] bg-[#F6ECE4]/70 p-6">
                <div>
                  <span className="eyebrow">Equipamiento recomendado para este tema</span>
                  <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618]">
                    Utensilios y productos recomendados en Amazon
                  </h2>
                </div>
                {article.products && article.products.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {article.products.slice(0, 2).map((p) => (
                      <div key={p.name} className="juno-card flex flex-col justify-between p-5">
                        <div>
                          <span className="rounded-full bg-[#F6ECE4] px-3 py-1 font-mono text-[11px] font-bold text-[#4A2618]">
                            {p.badge || "Selección editorial"}
                          </span>
                          <h3 className="mt-3 font-display text-lg font-extrabold text-[#4A2618]">
                            {p.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#5A3E2E]">
                            {p.analysis}
                          </p>
                        </div>
                        <div className="mt-4 pt-3">
                          <AmazonButton
                            queryES={p.queryES}
                            queryUS={p.queryUS}
                            asinES={p.asinES}
                            asinUS={p.asinUS}
                            label="Ver precio en Amazon"
                            compact
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {fallbackClusterProducts.slice(0, 2).map((prod) => (
                      <AmazonProductCard key={prod.id} product={prod} compact />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Buyer's Guide (Transactional) */}
            {article.buyersGuide && (
              <section id="guia-de-compra" className="scroll-mt-24 rounded-3xl border border-[#E4D2C3] bg-white p-6 sm:p-7">
                <span className="eyebrow">Criterios técnicos de elección</span>
                <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618]">
                  {article.buyersGuide.heading}
                </h2>
                <div className="article-prose mt-4">
                  {article.buyersGuide.paragraphs.map((p, idx) => (
                    <p key={idx} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black text-[#4A2618]">
                  Preguntas frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#E4D2C3] bg-white p-5 open:border-[#D94E34]/40"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-[#4A2618]">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6ECE4] font-mono text-sm text-[#4A2618] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#5A3E2E]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Author & Methodology Box */}
            <section className="rounded-3xl border border-[#E4D2C3] bg-[#F6ECE4] p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B8472A]">
                Autoría y Metodología Editorial · {SITE_DOMAIN}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4A2618]">
                Este contenido ha sido elaborado y revisado bajo la dirección editorial de{" "}
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="font-bold underline decoration-[#D94E34] underline-offset-4"
                >
                  {LEGAL_OWNER.fullName}
                </Link>{" "}
                cruzando especificaciones reales de fabricantes, fichas técnicas en Amazon España y
                Estados Unidos y pruebas de rendimiento térmico y cálculo de porciones.{" "}
                <Link href="/sobre-nosotros/" className="font-bold underline">
                  Cómo evaluamos cada producto →
                </Link>
              </p>
            </section>
          </article>

          {/* STICKY SIDEBAR (Desktop TOC + Calculator CTA + Dynamic Published Cluster Links) */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-22 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Tabla de contenidos"
                  className="hidden rounded-3xl border border-[#E4D2C3] bg-white p-5 lg:block"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C5B48]">
                    Contenido de esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-bold text-[#4A2618]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 transition-colors hover:bg-[#FAF2EA] hover:text-[#D94E34]"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-3xl bg-[#4A2618] p-6 text-white shadow-lg">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E8B85A]">
                  Herramienta gratuita
                </span>
                <h3 className="mt-2 font-display text-xl font-black text-white">
                  ¿Organizas una reunión o cumpleaños?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E8C4AE]">
                  Calcula en segundos cuántas pizzas pedir para adultos y niños y compara qué
                  diámetro sale más económico por cm².
                </p>
                <Link
                  href="/calculadora/"
                  className="btn btn-tomato shine mt-4 w-full text-xs"
                >
                  Abrir Calculadora de Pizzas →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#E4D2C3] bg-white p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C5B48]">
                    Guías y rankings relacionados
                  </p>
                  <ul className="mt-3 divide-y divide-[#EFE1D4]">
                    {related.map((rel) => (
                      <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                        <Link
                          href={`/${rel.slug}/`}
                          className="group block text-sm font-bold leading-snug text-[#4A2618] hover:text-[#D94E34]"
                        >
                          {rel.title}
                        </Link>
                        <span className="mt-1 block font-mono text-[10px] uppercase text-[#7C5B48]">
                          {rel.transactionalSubtype
                            ? SUBTYPE_LABELS[rel.transactionalSubtype]
                            : "Guía informativa"}{" "}
                          · {rel.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
