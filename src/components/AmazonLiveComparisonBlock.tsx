"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatFetchedAtES,
  pickBestLiveItem,
  type AmazonLiveItem,
  type AmazonVariationItem,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface ResolvedLiveEntry {
  primary: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonVariationItem[];
  dimensions: string[];
}

interface AmazonLiveComparisonBlockProps {
  products?: ArticleProduct[];
  fallbackProducts?: AmazonProductRecommendation[];
  subtype?: TransactionalSubtype | null;
  variant?: "full" | "compact";
  heading?: string;
}

export default function AmazonLiveComparisonBlock({
  products = [],
  fallbackProducts = [],
  subtype = null,
  variant = "full",
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveMap, setLiveMap] = useState<Record<string, ResolvedLiveEntry>>({});
  const [selectedVars, setSelectedVars] = useState<Record<string, string>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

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

  const switchRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
    window.dispatchEvent(new CustomEvent("cpp-region-change", { detail: next }));
  };

  // Normalize query key list for dependency stability
  const productSignature = useMemo(() => {
    if (products.length > 0) {
      return products
        .map((p) => `${p.name}|${p.asinES || ""}|${p.queryES || ""}`)
        .join(";;");
    }
    return fallbackProducts
      .map((p) => `${p.id}|${p.asinES || ""}|${p.queryES || ""}`)
      .join(";;");
  }, [products, fallbackProducts]);

  useEffect(() => {
    if (region !== "ES") return;

    const specs =
      products.length > 0
        ? products.map((p, idx) => ({
            key: `prod-${idx}-${p.name}`,
            asinES: p.asinES,
            queryES: p.queryES,
          }))
        : fallbackProducts.slice(0, 2).map((p) => ({
            key: `fb-${p.id}`,
            asinES: p.asinES,
            queryES: p.queryES,
          }));

    if (specs.length === 0) return;

    let cancelled = false;
    const asins = specs.map((s) => s.asinES).filter(Boolean) as string[];
    const searchQueries = specs.map((s) => s.queryES).filter(Boolean) as string[];

    fetchAmazonBundle({
      asins,
      searchQueries,
      country: "ES",
    }).then(async (bundle) => {
      if (cancelled || !bundle.live) return;

      const nextMap: Record<string, ResolvedLiveEntry> = {};
      const variationTargets: Array<{ key: string; asin: string }> = [];

      for (const spec of specs) {
        const direct = spec.asinES ? bundle.items[spec.asinES.toUpperCase()] : null;
        const searchHits = spec.queryES ? bundle.searches[spec.queryES] || [] : [];
        let primary: AmazonLiveItem | null = null;
        let alternatives: AmazonLiveItem[] = [];

        if (direct) {
          primary = direct;
          alternatives = searchHits.filter(
            (i) => i.asin !== direct.asin && i.in_stock && !i.is_out_of_stock
          );
        } else {
          const picked = pickBestLiveItem(searchHits);
          primary = picked.primary;
          alternatives = picked.alternatives;
        }

        nextMap[spec.key] = {
          primary,
          alternatives,
          variations: [],
          dimensions: [],
        };

        if (primary?.asin && variationTargets.length < (variant === "full" ? 2 : 1)) {
          variationTargets.push({ key: spec.key, asin: primary.asin });
        }
      }

      if (!cancelled) {
        setLiveMap(nextMap);
      }

      // Fetch GetVariations for top resolved ASINs so users get interactive size/color/model selectors
      if (variationTargets.length > 0 && !cancelled) {
        const varResults = await Promise.all(
          variationTargets.map(async (t) => {
            const res = await fetchAmazonVariations(t.asin, "ES");
            return { key: t.key, ...res };
          })
        );
        if (!cancelled) {
          setLiveMap((prev) => {
            const updated = { ...prev };
            for (const vr of varResults) {
              if (vr.variations.length > 1 && updated[vr.key]) {
                updated[vr.key] = {
                  ...updated[vr.key],
                  variations: vr.variations,
                  dimensions: vr.dimensions,
                };
              }
            }
            return updated;
          });
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, productSignature, variant, products, fallbackProducts]);

  // COMPACT MODE (Informational pages)
  if (variant === "compact") {
    if (products.length > 0) {
      const compactItems = products.slice(0, 2);
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {compactItems.map((p, idx) => {
            const key = `prod-${idx}-${p.name}`;
            const resolved = liveMap[key];
            const rec: AmazonProductRecommendation = {
              id: key,
              badge: p.badge || "Selección editorial",
              title: p.name,
              subtitle: p.bestFor || p.analysis.replace(/<[^>]+>/g, "").slice(0, 140),
              features: p.keySpecs?.slice(0, 3) || [],
              cluster: "",
              queryES: p.queryES,
              queryUS: p.queryUS,
              asinES: p.asinES,
              asinUS: p.asinUS,
              ctaLabel: "Ver en Amazon",
            };
            return (
              <AmazonProductCard
                key={key}
                product={rec}
                compact
                managedByParent
                preloadedItem={resolved?.primary || null}
                preloadedAlternatives={resolved?.alternatives || []}
                preloadedVariations={resolved?.variations || []}
              />
            );
          })}
        </div>
      );
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {fallbackProducts.slice(0, 2).map((prod) => {
          const key = `fb-${prod.id}`;
          const resolved = liveMap[key];
          return (
            <AmazonProductCard
              key={prod.id}
              product={prod}
              compact
              managedByParent
              preloadedItem={resolved?.primary || null}
              preloadedAlternatives={resolved?.alternatives || []}
              preloadedVariations={resolved?.variations || []}
            />
          );
        })}
      </div>
    );
  }

  // FULL MODE (Transactional product reviews + live comparison toggle)
  if (products.length === 0) return null;

  const hasAnyLivePrice =
    region === "ES" &&
    products.some((p, idx) => {
      const entry = liveMap[`prod-${idx}-${p.name}`];
      return Boolean(entry?.primary?.price_display);
    });

  const latestFetchedAt =
    region === "ES"
      ? products
          .map((p, idx) => liveMap[`prod-${idx}-${p.name}`]?.primary?.fetched_at)
          .find(Boolean) || null
      : null;
  const formattedFetchedAt = formatFetchedAtES(latestFetchedAt);

  const sectionTitle =
    heading ||
    (subtype === "single-product"
      ? "Análisis detallado y modelos alternativos en Amazon"
      : "Los mejores modelos reales analizados en Amazon");

  return (
    <section id="analisis-modelos" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            {region === "ES"
              ? "Catálogo Verificado · Amazon España"
              : "Selección Editorial · Amazon USA/Latam"}
          </span>
          <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
            {sectionTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {products.length >= 2 && (
            <div
              className="inline-flex rounded-full border border-[#D8B29C] bg-[#F6ECE4] p-1 font-mono text-[11px] font-bold"
              role="tablist"
              aria-label="Cambiar vista de productos"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "cards"}
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#4A2618] text-white shadow-sm"
                    : "text-[#5A3E2E] hover:text-[#4A2618]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#4A2618] text-white shadow-sm"
                    : "text-[#5A3E2E] hover:text-[#4A2618]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}

          <div
            className="inline-flex rounded-full border border-[#D8B29C] bg-white p-1 font-mono text-[10px] font-bold"
            role="group"
            aria-label="Tienda Amazon"
          >
            <button
              type="button"
              onClick={() => switchRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "ES" ? "bg-[#D94E34] text-white" : "text-[#5A3E2E]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => switchRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "US" ? "bg-[#D94E34] text-white" : "text-[#5A3E2E]"
              }`}
            >
              USA/Latam
            </button>
          </div>
        </div>
      </div>

      {viewMode === "table" && products.length >= 2 ? (
        <div className="overflow-x-auto rounded-3xl border border-[#E4D2C3] bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#4A2618] text-white">
              <tr>
                <th className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                  Modelo
                </th>
                <th className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                  Ideal para
                </th>
                <th className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                  Especificaciones clave
                </th>
                {hasAnyLivePrice && (
                  <th className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                    Amazon.es ahora
                  </th>
                )}
                <th className="px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE1D4]">
              {products.map((prod, idx) => {
                const key = `prod-${idx}-${prod.name}`;
                const entry = liveMap[key];
                const primary = region === "ES" ? entry?.primary || null : null;
                const imgUrl =
                  primary && !brokenImages[key]
                    ? primary.image_medium_url || primary.image_large_url
                    : null;
                const specsSummary = [
                  prod.tempSpec,
                  prod.sizeSpec,
                  prod.fuelOrMaterialSpec,
                ]
                  .filter(Boolean)
                  .slice(0, 2);

                return (
                  <tr
                    key={key}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF2EA]/60"}
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex items-start gap-3">
                        {imgUrl && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EFE1D4] bg-white p-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgUrl}
                              alt={prod.name}
                              loading="lazy"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [key]: true }))
                              }
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <span className="inline-block rounded-full bg-[#F6ECE4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#4A2618]">
                            #{idx + 1} · {prod.badge || "Top"}
                          </span>
                          <p className="mt-1 font-display text-sm font-extrabold text-[#4A2618]">
                            {prod.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-[#5A3E2E]">
                      {prod.bestFor}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#5A3E2E]">
                      <ul className="space-y-1">
                        {(specsSummary.length > 0
                          ? specsSummary
                          : (prod.keySpecs || []).slice(0, 2)
                        ).map((sp) => (
                          <li key={sp}>• {sp}</li>
                        ))}
                      </ul>
                    </td>
                    {hasAnyLivePrice && (
                      <td className="px-4 py-3.5 align-top">
                        {primary?.is_out_of_stock ? (
                          <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-900">
                            Sin stock
                          </span>
                        ) : primary?.price_display ? (
                          <div>
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="font-display text-base font-black text-[#4A2618]">
                                {primary.price_display}
                              </span>
                              {primary.list_price_display &&
                                primary.list_price_display !== primary.price_display && (
                                  <span className="font-mono text-[11px] text-[#7C5B48] line-through">
                                    {primary.list_price_display}
                                  </span>
                                )}
                            </div>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {typeof primary.savings_percentage === "number" &&
                                primary.savings_percentage > 0 && (
                                  <span className="rounded-full bg-[#2F5B34] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{primary.savings_percentage}%
                                  </span>
                                )}
                              {primary.in_stock && (
                                <span className="rounded-full bg-[#EEF5EE] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#2F5B34]">
                                  ✓ En stock
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] text-[#7C5B48]">
                            Consultar oferta
                          </span>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-3.5 align-top">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={primary?.asin || prod.asinES}
                        asinUS={prod.asinUS}
                        liveUrl={primary?.detail_page_url || null}
                        label="Ver en Amazon"
                        compact
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {hasAnyLivePrice && formattedFetchedAt && (
            <div className="border-t border-[#EFE1D4] bg-[#FAF2EA] px-4 py-2.5 font-mono text-[10px] text-[#7C5B48]">
              Precios y disponibilidad en Amazon.es consultados el {formattedFetchedAt} y sujetos a
              cambios en el momento de la compra.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const key = `prod-${idx}-${prod.name}`;
            const entry = liveMap[key];
            const isESLive = region === "ES" && Boolean(entry?.primary);
            const variations = isESLive ? entry?.variations || [] : [];
            const selectedVarAsin = selectedVars[key];
            const activeVar =
              selectedVarAsin && variations.length > 1
                ? variations.find((v) => v.asin === selectedVarAsin) || null
                : null;

            const primary = isESLive ? entry!.primary! : null;
            const imageUrl = isESLive
              ? activeVar?.image_url || primary?.image_large_url || primary?.image_medium_url || null
              : null;
            const priceDisplay = isESLive
              ? activeVar?.price_display ?? primary?.price_display ?? null
              : null;
            const listPriceDisplay = isESLive
              ? activeVar?.list_price_display ?? primary?.list_price_display ?? null
              : null;
            const savingsPct = isESLive
              ? activeVar?.savings_percentage ?? primary?.savings_percentage ?? null
              : null;
            const isOutOfStock = isESLive
              ? Boolean(activeVar ? activeVar.is_out_of_stock : primary?.is_out_of_stock)
              : false;
            const inStock = isESLive
              ? Boolean(activeVar ? activeVar.in_stock : primary?.in_stock)
              : false;
            const liveUrl = isESLive
              ? activeVar?.detail_page_url || primary?.detail_page_url || null
              : null;
            const alternatives = isESLive ? entry?.alternatives || [] : [];
            const itemFetchedAt = isESLive ? formatFetchedAtES(primary?.fetched_at) : "";

            return (
              <div
                key={key}
                className="rounded-3xl border border-[#E4D2C3] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F6ECE4] px-3 py-1 font-mono text-xs font-bold text-[#4A2618]">
                    #{idx + 1} · {prod.badge || "Recomendado"}
                  </span>
                  {isESLive && !isOutOfStock && inStock && priceDisplay && (
                    <span className="inline-flex items-center rounded-full bg-[#EEF5EE] px-2.5 py-1 font-mono text-[11px] font-bold text-[#2F5B34]">
                      ✓ En stock en Amazon.es
                    </span>
                  )}
                </div>

                <div className={`mt-4 grid gap-5 ${imageUrl && !brokenImages[key] ? "sm:grid-cols-12 sm:items-start" : ""}`}>
                  {imageUrl && !brokenImages[key] && (
                    <div className="min-w-0 sm:col-span-4">
                      <a
                        href={
                          liveUrl ||
                          buildAmazonUrl(
                            {
                              queryES: prod.queryES,
                              queryUS: prod.queryUS,
                              asinES: prod.asinES,
                              asinUS: prod.asinUS,
                            },
                            region
                          )
                        }
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EFE1D4] bg-white p-4 transition-shadow hover:shadow-md"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl}
                          alt={prod.name}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [key]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      </a>
                    </div>
                  )}

                  <div className={imageUrl && !brokenImages[key] ? "min-w-0 sm:col-span-8" : ""}>
                    <h3 className="font-display text-xl font-black text-[#4A2618] sm:text-2xl">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#7C5B48]">
                      Ideal para: {prod.bestFor}
                    </p>

                    {/* Strict Hybrid Live ES Price Block */}
                    {isESLive && isOutOfStock && (
                      <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                        <p className="font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
                        {alternatives.length > 0 && (
                          <div className="mt-2.5 space-y-2 border-t border-amber-200 pt-2.5">
                            <p className="font-mono text-[10px] font-bold uppercase text-amber-800">
                              Alternativas en stock encontradas ahora:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              {alternatives.slice(0, 2).map((alt) => (
                                <a
                                  key={alt.asin}
                                  href={alt.detail_page_url || "#"}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2 transition-colors hover:bg-[#FAF2EA]"
                                >
                                  {(alt.image_medium_url || alt.image_large_url) && (
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-0.5">
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={alt.image_medium_url || alt.image_large_url || ""}
                                        alt={alt.title || alt.asin}
                                        loading="lazy"
                                        className="max-h-full max-w-full object-contain"
                                      />
                                    </div>
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <p className="line-clamp-2 text-[11px] font-bold text-[#4A2618]">
                                      {alt.title || alt.asin}
                                    </p>
                                    {alt.price_display && (
                                      <p className="mt-0.5 font-mono text-[11px] font-black text-[#2F5B34]">
                                        {alt.price_display} · ✓ En stock
                                      </p>
                                    )}
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {isESLive && !isOutOfStock && priceDisplay && (
                      <div className="mt-3 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#EFE1D4] bg-[#FAF2EA] px-4 py-2.5">
                        <span className="font-display text-2xl font-black text-[#4A2618]">
                          {priceDisplay}
                        </span>
                        {listPriceDisplay && listPriceDisplay !== priceDisplay && (
                          <span className="font-mono text-xs text-[#7C5B48] line-through">
                            {listPriceDisplay}
                          </span>
                        )}
                        {typeof savingsPct === "number" && savingsPct > 0 && (
                          <span className="rounded-full bg-[#2F5B34] px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                            -{savingsPct}%
                          </span>
                        )}
                        {inStock && (
                          <span className="rounded-full bg-[#EEF5EE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2F5B34]">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                    )}

                    {/* Interactive GetVariations Selector */}
                    {isESLive && variations.length > 1 && (
                      <div className="mt-3">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C5B48]">
                          {entry?.dimensions?.length
                            ? `Elige ${entry.dimensions.join(" / ")}:`
                            : "Variantes disponibles en Amazon.es:"}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {variations.slice(0, 8).map((v) => {
                            const isSelected =
                              (activeVar?.asin || primary?.asin) === v.asin;
                            return (
                              <button
                                key={v.asin}
                                type="button"
                                onClick={() => {
                                  setSelectedVars((prev) => ({ ...prev, [key]: v.asin }));
                                  setBrokenImages((prev) => ({ ...prev, [key]: false }));
                                }}
                                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                                  isSelected
                                    ? "border-[#4A2618] bg-[#4A2618] text-white"
                                    : "border-[#D8B29C] bg-[#FAF2EA] text-[#4A2618] hover:bg-[#F6ECE4]"
                                }`}
                              >
                                {v.label}
                                {v.price_display ? ` · ${v.price_display}` : ""}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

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
                  </div>
                </div>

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
                    asinES={activeVar?.asin || primary?.asin || prod.asinES}
                    asinUS={prod.asinUS}
                    liveUrl={liveUrl}
                    label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                    showRegionToggle
                  />
                  {isESLive && priceDisplay && itemFetchedAt && (
                    <p className="mt-2 font-mono text-[10px] text-[#7C5B48]">
                      Precio y disponibilidad en Amazon.es consultados el {itemFetchedAt} (sujetos a
                      cambios).
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
