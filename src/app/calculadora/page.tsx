import type { Metadata } from "next";
import Link from "next/link";
import PizzaCalculatorSuite from "@/components/PizzaCalculatorSuite";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Cuántas Pizzas Pedir y Comparador de Tamaño €/cm²`,
  description:
    "Calcula cuántas pizzas pedir para reuniones, cumpleaños infantiles y eventos empresariales según adultos, niños, apetito y presupuesto, y compara qué diámetro rinde más por cm².",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
  robots: { index: true, follow: true },
};

export default function CalculadoraPage() {
  const partyPicks = FEATURED_AMAZON_CATALOG["eventos-y-servicio-pizza"];

  return (
    <>
      <section className="juno-hero-stage border-b border-[#4A2618]/10 py-12 sm:py-16">
        <div className="wrap">
          <nav className="flex items-center gap-2 font-mono text-xs font-bold text-[#5A3E2E]">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#4A2618]">Calculadora Interactiva</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#4A2618] sm:text-5xl">
            Calculadora de Pizzas y Comparador de Superficie (π · r²)
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5A3E2E] sm:text-lg">
            Ajusta adultos, niños, tamaño de pizza, acompañamientos y presupuesto para acertar al
            milímetro en {SITE_DOMAIN}, o compara dos tamaños para saber cuál ofrece más cm² por tu
            dinero.
          </p>
        </div>
      </section>

      <div className="wrap space-y-14 py-10 sm:py-14">
        <PizzaCalculatorSuite />

        <section>
          <span className="eyebrow">Equipamiento para tu Pizza Party</span>
          <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
            Imprescindibles en Amazon para servir pizzas calientes en reuniones
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {partyPicks.map((p) => (
              <AmazonProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
