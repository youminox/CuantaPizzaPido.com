import type { Metadata } from "next";
import Link from "next/link";
import JunoPizzaHero from "@/components/home/JunoPizzaHero";
import JunoScrollSections from "@/components/home/JunoScrollSections";
import PizzaCalculatorSuite from "@/components/PizzaCalculatorSuite";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_DOMAIN} — Calculadora de Pizzas por Persona, Ahorro por Tamaño y Hornos`,
  },
  description:
    "Calcula cuántas pizzas pedir para reuniones familiares, cumpleaños y eventos empresariales, compara qué tamaño sale más barato por superficie (π·r²) y descubre los mejores hornos, piedras y utensilios en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  robots: { index: true, follow: true },
};

const HOME_FAQS = [
  {
    q: "¿Cuántas porciones de pizza se calculan por adulto y por niño?",
    a: "Como regla base para pizzas medianas (30 cm) o familiares (36 cm) cortadas en 8 porciones, un adulto con apetito normal come entre 3 y 4 porciones (unos 385 cm² de pizza) y un niño menor de 12 años entre 1,5 y 2 porciones (unos 205 cm²). Si hay entrantes abundantes o tarta de cumpleaños, puedes reducir el total entre un 15% y un 25%.",
  },
  {
    q: "¿Es verdad que 1 pizza grande de 40 cm tiene más comida que 2 medianas de 28 cm?",
    a: "Sí. El área crece con el cuadrado del radio (A = π · r²). Una sola pizza de 40 cm ofrece 1.256 cm² de superficie, superando ligeramente a dos pizzas de 28 cm (1.231 cm²) y con mucha menos proporción de borde seco.",
  },
  {
    q: "¿Qué horno de pizza conviene comprar si vivo en un piso sin terraza?",
    a: "Para interior necesitas un horno eléctrico de alta temperatura sin humo. En gama económica (100–130 €) destacan el G3 Ferrari Delizia G10006 y el Ariete 909 (400 °C con piedra refractaria); si buscas nivel profesional de 450 °C en la encimera, los referentes son el Ooni Volt 12, el Unold Luigi y el Sage Smart Oven Pizzaiolo.",
  },
  {
    q: "¿Los enlaces de Amazon sirven tanto en España como en Estados Unidos y Latinoamérica?",
    a: "Sí. CuantaPizzaPido.com detecta automáticamente tu región para mostrarte disponibilidad en Amazon España (amazon.es) o en Amazon USA y Latinoamérica (amazon.com), y además puedes cambiar de tienda manualmente en cualquier botón o en la barra superior.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const topInformational = published.filter((a) => a.type === "informational").slice(0, 8);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const topHomeAmazonPicks = [
    FEATURED_AMAZON_CATALOG["hornos-pizza-exterior"][0],
    FEATURED_AMAZON_CATALOG["hornos-pizza-electricos"][0],
    FEATURED_AMAZON_CATALOG["piedras-y-aceros-pizza"][0],
  ];

  const websiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        inLanguage: "es",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/buscador/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.fullName,
          alternateName: LEGAL_OWNER.publicName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* 1. JUNO ("protein-iced-tea") Hero Stage + Arched Espresso Curved Marquee Wipe */}
      <JunoPizzaHero
        publishedCount={published.length}
        photoCount={featuredWithPhotos.length || 20}
      />

      {/* 2. Dual Interactive Pizza Calculator & Surface/Price (π·r²) Comparator */}
      <div className="wrap py-8 sm:py-12">
        <PizzaCalculatorSuite />
      </div>

      {/* 3. JUNO Scroll Choreography: Curved White Ribbon + 4 Tilted Cards + 3-Style Lineup */}
      <JunoScrollSections />

      {/* 4. MANDATORY HOME VISUAL PHOTO GALLERY: Strictly ONLY the 20 Transactional Articles with Verified .webp < 100 KB Photos */}
      {featuredWithPhotos.length > 0 && (
        <section id="analisis-destacados" className="wrap scroll-mt-24 py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-reveal="">
            <div>
              <span className="eyebrow">Galería Visual · Top {featuredWithPhotos.length} en Amazon</span>
              <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
                Rankings y modelos estrella analizados
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5A3E2E] sm:text-base">
                Selección editorial de los mejores hornos exteriores de 500 °C, hornos eléctricos de
                interior, piedras refractarias, aceros, palas, moldes Detroit y mesas de pizza party
                en Amazon España y USA/Latam.
              </p>
            </div>
            <Link
              href="/guias/"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34] hover:underline"
            >
              Ver todas las guías ({published.length}) →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredWithPhotos.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="juno-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#F6ECE4]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#4A2618]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#E8C4AE] backdrop-blur-sm">
                    {art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Ranking"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display text-base font-extrabold leading-snug text-[#4A2618] group-hover:text-[#D94E34]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A3E2E]">
                      {art.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#EFE1D4] pt-3 font-mono text-[10px] font-bold text-[#7C5B48]">
                    <span>{art.readTime}</span>
                    <span className="text-[#D94E34]">Leer análisis →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. The 7 Thematic Silo Hubs */}
      <section className="border-y border-[#E4D2C3] bg-[#F6ECE4]/70 py-16">
        <div className="wrap">
          <div className="max-w-2xl" data-reveal="">
            <span className="eyebrow">Arquitectura por Especialidad</span>
            <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
              Explora nuestras 7 categorías pizceras
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="juno-card group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF2EA] text-2xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#F6ECE4] px-2.5 py-1 font-mono text-[10px] font-bold text-[#4A2618]">
                      {clusterCounts.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#4A2618] group-hover:text-[#D94E34]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A3E2E]">{c.heroSummary}</p>
                </div>
                <span className="mt-4 font-mono text-[11px] font-bold uppercase text-[#D94E34]">
                  Entrar al hub →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides (Events, Dough, Fermentation & Recipes) */}
      {topInformational.length > 0 && (
        <section className="wrap py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Tendencias, Cantidades y Recetas</span>
              <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
                Guías prácticas para eventos y masa casera
              </h2>
            </div>
            <Link
              href="/guias/"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34] hover:underline"
            >
              Ver archivo completo →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topInformational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="juno-card flex flex-col justify-between p-5"
              >
                <div>
                  <span className="rounded-full bg-[#F6ECE4] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4A2618]">
                    Guía práctica
                  </span>
                  <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-[#4A2618]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5A3E2E]">
                    {art.metaDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EFE1D4] pt-3 font-mono text-[10px] font-bold text-[#7C5B48]">
                  <span>{art.readTime}</span>
                  <span className="text-[#D94E34]">Leer guía →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 7. Quick Amazon Conversion Picks */}
      <section className="border-t border-[#E4D2C3] bg-[#FBF4EC] py-16">
        <div className="wrap">
          <span className="eyebrow">Selección Directa Amazon ES &amp; USA/Latam</span>
          <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
            Tres imprescindibles para subir de nivel tus pizzas
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {topHomeAmazonPicks.map((prod) => (
              <AmazonProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Home FAQs */}
      <section className="wrap py-16">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">Dudas Frecuentes</span>
          <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618]">
            Preguntas rápidas sobre pedidos, tamaños y hornos
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#E4D2C3] bg-white p-5 open:border-[#D94E34]/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-[#4A2618]">
                  <span>{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6ECE4] font-mono text-sm text-[#4A2618] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#5A3E2E]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
