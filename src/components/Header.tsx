"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { SITE_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/calculadora/", label: "Calculadora" },
  { href: "/hornos-pizza-exterior/", label: "Hornos Exterior" },
  { href: "/hornos-pizza-electricos/", label: "Eléctricos" },
  { href: "/piedras-y-aceros-pizza/", label: "Piedras y Acero" },
  { href: "/utensilios-masa-y-corte/", label: "Utensilios" },
  { href: "/guias/", label: "Guías" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener("cpp-region-change", onRegionChange);
    return () => window.removeEventListener("cpp-region-change", onRegionChange);
  }, []);

  const switchRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
    window.dispatchEvent(new CustomEvent("cpp-region-change", { detail: next }));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#4A2618]/10 bg-[#FAF2EA]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4A2618] text-white shadow-sm transition-transform group-hover:rotate-12">
            <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
              <circle cx="16" cy="16" r="12" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
              <path d="M16 7 L24 23 A10 10 0 0 1 8 23 Z" fill="#E8B85A" />
              <circle cx="16" cy="14" r="1.8" fill="#D94E34" />
              <circle cx="13.5" cy="19" r="1.6" fill="#D94E34" />
              <circle cx="18.5" cy="18.8" r="1.6" fill="#D94E34" />
            </svg>
          </span>
          <span className="font-display text-lg font-black tracking-tight text-[#4A2618]">
            {SITE_NAME}
            <span className="text-[#D94E34]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-bold text-[#4A2618]/85 transition-colors hover:bg-[#E8C4AE]/55 hover:text-[#4A2618]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="hidden items-center rounded-full border border-[#D8B29C] bg-[#F6ECE4] p-0.5 font-mono text-[10px] font-bold sm:inline-flex"
            role="group"
            aria-label="Región de Amazon"
          >
            <button
              type="button"
              onClick={() => switchRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "ES" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => switchRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "US" ? "bg-[#4A2618] text-white" : "text-[#5A3E2E]"
              }`}
            >
              USA/Latam
            </button>
          </div>

          <Link
            href="/buscador/"
            aria-label="Buscar guías y productos"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8B29C] bg-[#F6ECE4] text-[#4A2618] transition-colors hover:bg-[#E8C4AE]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#4A2618] text-white lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E4D2C3] bg-[#FAF2EA] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#F6ECE4] px-4 py-2.5 font-display text-sm font-bold text-[#4A2618]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-[#D8B29C] bg-white px-4 py-2">
              <span className="font-mono text-xs font-bold text-[#5A3E2E]">Tienda Amazon:</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => switchRegion("ES")}
                  className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                    region === "ES" ? "bg-[#4A2618] text-white" : "bg-[#F6ECE4] text-[#4A2618]"
                  }`}
                >
                  España (.es)
                </button>
                <button
                  type="button"
                  onClick={() => switchRegion("US")}
                  className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                    region === "US" ? "bg-[#4A2618] text-white" : "bg-[#F6ECE4] text-[#4A2618]"
                  }`}
                >
                  USA/Latam (.com)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
