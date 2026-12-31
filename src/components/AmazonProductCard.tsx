"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtES,
  pickBestLiveItem,
  type AmazonLiveItem,
  type AmazonVariationItem,
} from "@/lib/amazon-creators-client";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  compact?: boolean;
  /** Optional pre-fetched Creators API item from a parent batched bundle */
  preloadedItem?: AmazonLiveItem | null;
  /** Optional pre-fetched in-stock alternatives from SearchItems */
  preloadedAlternatives?: AmazonLiveItem[];
  /** Optional pre-fetched variations from GetVariations */
  preloadedVariations?: AmazonVariationItem[];
  /** Skip self-fetching when parent component handles batch fetch */
  managedByParent?: boolean;
}

export default function AmazonProductCard({
  product,
  compact = false,
  preloadedItem = null,
  preloadedAlternatives = [],
  preloadedVariations = [],
  managedByParent = false,
}: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItem, setLiveItem] = useState<AmazonLiveItem | null>(preloadedItem);
  const [alternatives, setAlternatives] = useState<AmazonLiveItem[]>(preloadedAlternatives);
  const [variations, setVariations] = useState<AmazonVariationItem[]>(preloadedVariations);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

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
    if (managedByParent) {
      setLiveItem(preloadedItem);
      setAlternatives(preloadedAlternatives);
      setVariations(preloadedVariations);
      setImgError(false);
    }
  }, [managedByParent, preloadedItem, preloadedAlternatives, preloadedVariations]);

  useEffect(() => {
    if (managedByParent || region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const direct = product.asinES ? bundle.items[product.asinES.toUpperCase()] : null;
      const searchHits = product.queryES ? bundle.searches[product.queryES] || [] : [];
      if (direct) {
        setLiveItem(direct);
        setAlternatives(
          searchHits.filter((i) => i.asin !== direct.asin && i.in_stock && !i.is_out_of_stock)
        );
      } else {
        const picked = pickBestLiveItem(searchHits);
        setLiveItem(picked.primary);
        setAlternatives(picked.alternatives);
      }
      setImgError(false);
    });
    return () => {
      cancelled = true;
    };
  }, [managedByParent, region, product.asinES, product.queryES]);

  const activeVariation =
    selectedVarAsin && variations.length > 1
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const isESLive = region === "ES" && Boolean(liveItem);
  const imageUrl = isESLive
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;

  const priceDisplay = isESLive
    ? activeVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const listPriceDisplay = isESLive
    ? activeVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const savingsPct = isESLive
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const isOutOfStock = isESLive
    ? Boolean(activeVariation ? activeVariation.is_out_of_stock : liveItem?.is_out_of_stock)
    : false;
  const inStock = isESLive
    ? Boolean(activeVariation ? activeVariation.in_stock : liveItem?.in_stock)
    : false;
  const liveUrl = isESLive
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const fetchedLabel = isESLive ? formatFetchedAtES(liveItem?.fetched_at) : "";

  return (
    <div className="juno-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#F6ECE4] px-3 py-1 font-mono text-[11px] font-bold text-[#4A2618]">
            {product.badge}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7C5B48]">
            {region === "ES" ? "Amazon.es" : "Amazon.com"}
          </span>
        </div>

        {/* White-framed HD product image when available in ES live mode */}
        {imageUrl && !imgError && (
          <a
            href={liveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EFE1D4] bg-white p-3 transition-shadow hover:shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={product.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#4A2618]">
          {product.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5A3E2E]">{product.subtitle}</p>

        {/* Strict Hybrid Price & Stock (ONLY ES + live + price_display) */}
        {isESLive && isOutOfStock && (
          <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
            <p className="font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
            {alternatives.length > 0 && (
              <div className="mt-2 space-y-1.5 border-t border-amber-200 pt-2">
                <p className="font-mono text-[10px] font-bold uppercase text-amber-800">
                  Alternativas disponibles ahora:
                </p>
                {alternatives.slice(0, 2).map((alt) => (
                  <a
                    key={alt.asin}
                    href={alt.detail_page_url || "#"}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#4A2618] transition-colors hover:bg-[#FAF2EA]"
                  >
                    <span className="line-clamp-1">{alt.title || alt.asin}</span>
                    {alt.price_display && (
                      <span className="shrink-0 font-mono font-black text-[#2F5B34]">
                        {alt.price_display}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {isESLive && !isOutOfStock && priceDisplay && (
          <div className="mt-3 rounded-2xl border border-[#EFE1D4] bg-[#FAF2EA]/80 px-3.5 py-2.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-2xl font-black text-[#4A2618]">
                {priceDisplay}
              </span>
              {listPriceDisplay && listPriceDisplay !== priceDisplay && (
                <span className="font-mono text-xs text-[#7C5B48] line-through">
                  {listPriceDisplay}
                </span>
              )}
              {typeof savingsPct === "number" && savingsPct > 0 && (
                <span className="rounded-full bg-[#2F5B34] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                  -{savingsPct}%
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {inStock && (
                <span className="inline-flex items-center rounded-full bg-[#EEF5EE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2F5B34]">
                  ✓ En stock
                </span>
              )}
              {fetchedLabel && (
                <span className="font-mono text-[10px] text-[#7C5B48]">
                  Actualizado: {fetchedLabel}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Interactive GetVariations Selector when variations.length > 1 */}
        {isESLive && variations.length > 1 && (
          <div className="mt-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C5B48]">
              Opciones disponibles:
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {variations.slice(0, 6).map((v) => {
                const isSelected = (activeVariation?.asin || liveItem?.asin) === v.asin;
                return (
                  <button
                    key={v.asin}
                    type="button"
                    onClick={() => {
                      setSelectedVarAsin(v.asin);
                      setImgError(false);
                    }}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                      isSelected
                        ? "border-[#4A2618] bg-[#4A2618] text-white"
                        : "border-[#D8B29C] bg-white text-[#4A2618] hover:bg-[#F6ECE4]"
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {!compact && product.features?.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-[#EFE1D4] pt-3 text-xs leading-relaxed text-[#5A3E2E]">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94E34]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 border-t border-[#EFE1D4] pt-4">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={liveUrl}
          label={product.ctaLabel || "Ver en Amazon"}
          compact={compact}
          showRegionToggle={!compact}
        />
        {isESLive && priceDisplay && fetchedLabel && (
          <p className="mt-2 font-mono text-[10px] leading-snug text-[#7C5B48]">
            Precio y disponibilidad en Amazon.es sujetos a cambios ({fetchedLabel}).
          </p>
        )}
      </div>
    </div>
  );
}
