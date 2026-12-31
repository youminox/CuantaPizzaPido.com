"use client";

import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonVariationItem {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariationItem[];
  reason?: string;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_REQUEST = 10;
const MAX_SEARCHES_PER_REQUEST = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariationItem[] }>
>();
const inflightRequests = new Map<string, Promise<AmazonBundleResult>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T) {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeQuery(q: string): string {
  return q.trim();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postSingleBundle(
  country: "ES",
  partnerTag: string,
  asins: string[],
  searchQueries: string[],
  variationAsin?: string
): Promise<AmazonBundleResult> {
  const dedupKey = JSON.stringify({
    c: country,
    t: partnerTag,
    a: [...asins].sort(),
    q: [...searchQueries].sort(),
    v: variationAsin || "",
  });

  const existing = inflightRequests.get(dedupKey);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country,
          partner_tag: partnerTag,
          asins,
          search_queries: searchQueries,
          variation_asin: variationAsin || undefined,
        }),
      });

      if (!res.ok) {
        return {
          live: false,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }

      const data = await res.json();
      const items: Record<string, AmazonLiveItem> =
        data?.items && typeof data.items === "object" ? data.items : {};
      const searches: Record<string, AmazonLiveItem[]> =
        data?.searches && typeof data.searches === "object" ? data.searches : {};
      const dimensions: string[] = Array.isArray(data?.dimensions) ? data.dimensions : [];
      const variations: AmazonVariationItem[] = Array.isArray(data?.variations)
        ? data.variations
        : [];

      for (const asin of asins) {
        setCached(itemCache, `${country}:${partnerTag}:${asin}`, items[asin] || null);
      }
      for (const q of searchQueries) {
        const list = Array.isArray(searches[q]) ? searches[q] : [];
        setCached(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`, list);
        for (const it of list) {
          if (it?.asin) {
            setCached(itemCache, `${country}:${partnerTag}:${it.asin}`, it);
          }
        }
      }
      if (variationAsin && ASIN_RE.test(variationAsin)) {
        setCached(variationCache, `${country}:${partnerTag}:${variationAsin}`, {
          dimensions,
          variations,
        });
      }

      return {
        live: Boolean(data?.live),
        items,
        searches,
        dimensions,
        variations,
        reason: typeof data?.reason === "string" ? data.reason : undefined,
      };
    } catch {
      return {
        live: false,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inflightRequests.delete(dedupKey);
    }
  })();

  inflightRequests.set(dedupKey, promise);
  return promise;
}

/**
 * Deduplicated, cached client for the central Amazon Creators API Edge Function.
 * Strictly enforces ES-only live pricing (Hybrid Mode): returns empty non-live state for US.
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country = req.country || "ES";
  if (country !== "ES") {
    return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
  }

  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map(normalizeQuery).filter(Boolean))
  );

  const cleanVariationAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : undefined;

  const mergedItems: Record<string, AmazonLiveItem> = {};
  const mergedSearches: Record<string, AmazonLiveItem[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonVariationItem[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const hit = getCached(itemCache, `${country}:${partnerTag}:${asin}`);
    if (hit !== undefined) {
      if (hit) mergedItems[asin] = hit;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`);
    if (hit !== undefined) {
      mergedSearches[q] = hit;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariationAsin: string | undefined = cleanVariationAsin;
  if (cleanVariationAsin) {
    const hit = getCached(variationCache, `${country}:${partnerTag}:${cleanVariationAsin}`);
    if (hit !== undefined) {
      mergedDimensions = hit.dimensions;
      mergedVariations = hit.variations;
      needVariationAsin = undefined;
    }
  }

  if (missingAsins.length > 0 || missingQueries.length > 0 || needVariationAsin) {
    const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_REQUEST);
    const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_REQUEST);
    const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);

    const promises: Promise<AmazonBundleResult>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      promises.push(
        postSingleBundle(
          country,
          partnerTag,
          asinChunks[i] || [],
          queryChunks[i] || [],
          i === 0 ? needVariationAsin : undefined
        )
      );
    }

    const results = await Promise.all(promises);
    for (const r of results) {
      Object.assign(mergedItems, r.items);
      Object.assign(mergedSearches, r.searches);
      if (r.variations.length > 0) {
        mergedVariations = r.variations;
        mergedDimensions = r.dimensions;
      }
    }
  }

  const hasAnyLive =
    Object.keys(mergedItems).length > 0 ||
    Object.values(mergedSearches).some((arr) => arr.length > 0) ||
    mergedVariations.length > 0;

  return {
    live: hasAnyLive,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonStoreRegion = "ES",
  partnerTag: string = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonVariationItem[] }> {
  const clean = String(asin || "").trim().toUpperCase();
  if (country !== "ES" || !ASIN_RE.test(clean)) {
    return { dimensions: [], variations: [] };
  }
  const res = await fetchAmazonBundle({
    variationAsin: clean,
    country,
    partnerTag,
  });
  return { dimensions: res.dimensions, variations: res.variations };
}

export function pickBestLiveItem(
  items: AmazonLiveItem[] | undefined
): { primary: AmazonLiveItem | null; alternatives: AmazonLiveItem[] } {
  if (!Array.isArray(items) || items.length === 0) {
    return { primary: null, alternatives: [] };
  }
  const inStockItem = items.find((i) => i.in_stock && !i.is_out_of_stock);
  const primary = inStockItem || items[0];
  const alternatives = items.filter(
    (i) => i.asin !== primary.asin && i.in_stock && !i.is_out_of_stock
  );
  return { primary, alternatives };
}

export function formatFetchedAtES(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}
