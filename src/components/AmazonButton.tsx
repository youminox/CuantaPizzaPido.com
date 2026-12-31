"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  className?: string;
  showRegionToggle?: boolean;
  compact?: boolean;
  /** Verified Amazon.es detail URL returned by Creators API (only used when region === "ES") */
  liveUrl?: string | null;
  /** Verified EUR price display from Creators API (only rendered when region === "ES") */
  livePrice?: string | null;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver precio en Amazon",
  className = "",
  showRegionToggle = false,
  compact = false,
  liveUrl = null,
  livePrice = null,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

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

  const href =
    region === "ES" && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
    window.dispatchEvent(new CustomEvent("cpp-region-change", { detail: next }));
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D94E34] to-[#B83D26] font-display font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:shadow-lg ${
          compact ? "px-4 py-2 text-xs" : "px-5 py-2.5 text-sm"
        } ${className}`}
      >
        <span>{label}</span>
        {region === "ES" && livePrice && (
          <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] font-black text-[#4A2618]">
            {livePrice}
          </span>
        )}
        <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
          {region === "ES" ? "Amazon.es" : "Amazon.com"}
        </span>
      </a>
      {showRegionToggle && (
        <div
          className="inline-flex rounded-full border border-[#D8B29C] bg-[#F6ECE4] p-0.5 font-mono text-[10px] font-bold"
          role="group"
          aria-label="Seleccionar tienda Amazon"
        >
          <button
            type="button"
            onClick={() => toggleRegion("ES")}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              region === "ES" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E] hover:text-[#4A2618]"
            }`}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => toggleRegion("US")}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              region === "US" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E] hover:text-[#4A2618]"
            }`}
          >
            USA/Latam
          </button>
        </div>
      )}
    </div>
  );
}
