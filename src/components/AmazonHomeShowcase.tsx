"use client";

import { useEffect, useState } from "react";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  FEATURED_AMAZON_CATALOG,
  saveUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtES,
  pickBestLiveItem,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

const HOME_FLAGSHIP_PICKS: AmazonProductRecommendation[] = [
  FEATURED_AMAZON_CATALOG["hornos-pizza-electricos"][0], // G3 Ferrari Delizia G10006
  FEATURED_AMAZON_CATALOG["piedras-y-aceros-pizza"][0], // Unicook Piedra Cordierita 38x30
  FEATURED_AMAZON_CATALOG["palas-y-accesorios-horno"][0], // Ooni Perforated Pizza Peel 12"
  FEATURED_AMAZON_CATALOG["utensilios-masa-y-corte"][0], // OXO Good Grips 4" Cortapizzas
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [resolvedMap, setResolvedMap] = useState<
    Record<string, { primary: AmazonLiveItem | null; alternatives: AmazonLiveItem[] }>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener("cpp-region-change", onRegionChange);
    return () => window.removeEventListener("cpp-region-change", onRegionChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      asins: HOME_FLAGSHIP_PICKS.map((p) => p.asinES).filter(Boolean) as string[],
      searchQueries: HOME_FLAGSHIP_PICKS.map((p) => p.queryES),
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const next: Record<
        string,
        { primary: AmazonLiveItem | null; alternatives: AmazonLiveItem[] }
      > = {};
      for (const pick of HOME_FLAGSHIP_PICKS) {
        const direct = pick.asinES ? bundle.items[pick.asinES.toUpperCase()] : null;
        const searchHits = bundle.searches[pick.queryES] || [];
        if (direct) {
          next[pick.id] = {
            primary: direct,
            alternatives: searchHits.filter(
              (i) => i.asin !== direct.asin && i.in_stock && !i.is_out_of_stock
            ),
          };
        } else {
          next[pick.id] = pickBestLiveItem(searchHits);
        }
      }
      setResolvedMap(next);
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const switchRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
    window.dispatchEvent(new CustomEvent("cpp-region-change", { detail: next }));
  };

  const anyFetchedAt =
    region === "ES"
      ? Object.values(resolvedMap)
          .map((r) => r.primary?.fetched_at)
          .find(Boolean) || null
      : null;
  const formattedDate = formatFetchedAtES(anyFetchedAt);

  return (
    <section className="border-t border-[#E4D2C3] bg-[#FBF4EC] py-16">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              {region === "ES"
                ? "Vitrina En Vivo · Amazon España"
                : "Selección Directa · Amazon USA/Latam"}
            </span>
            <h2 className="mt-1 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
              Cuatro imprescindibles para tus pizzas caseras y fiestas
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5A3E2E]">
              Horno de 400 °C, piedra refractaria de cordierita, pala perforada de aluminio y
              cortapizzas profesional seleccionados para hornear y servir como una pizzería.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-full border border-[#D8B29C] bg-white p-1 font-mono text-[11px] font-bold sm:self-auto"
            role="group"
            aria-label="Cambiar tienda Amazon"
          >
            <button
              type="button"
              onClick={() => switchRegion("ES")}
              className={`rounded-full px-3 py-1 transition-colors ${
                region === "ES" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E]"
              }`}
            >
              Amazon.es
            </button>
            <button
              type="button"
              onClick={() => switchRegion("US")}
              className={`rounded-full px-3 py-1 transition-colors ${
                region === "US" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E]"
              }`}
            >
              USA/Latam
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_FLAGSHIP_PICKS.map((prod) => (
            <AmazonProductCard
              key={prod.id}
              product={prod}
              managedByParent
              preloadedItem={resolvedMap[prod.id]?.primary || null}
              preloadedAlternatives={resolvedMap[prod.id]?.alternatives || []}
            />
          ))}
        </div>

        {region === "ES" && formattedDate && (
          <p className="mt-5 font-mono text-[11px] text-[#7C5B48]">
            Precios y stock en Amazon España verificados el {formattedDate}. La disponibilidad y el
            precio final aplicables son los mostrados en Amazon.es en el momento de la compra.
          </p>
        )}
      </div>
    </section>
  );
}
