"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

type EventPresetId = "familiar" | "infantil" | "amigos" | "empresa";
type AppetiteLevel = "ligero" | "normal" | "hambriento";
type SidesLevel = "ninguno" | "ligero" | "abundante" | "cumple";
type PizzaSizeId = "personal" | "mediana" | "familiar" | "xxl" | "gigante" | "rectangular";

interface SizeSpec {
  id: PizzaSizeId;
  label: string;
  diameterCm: number;
  areaCm2: number;
  defaultSlices: number;
  defaultPriceEur: number;
}

const PIZZA_SIZES: SizeSpec[] = [
  {
    id: "personal",
    label: 'Personal (22 cm / 9")',
    diameterCm: 22,
    areaCm2: Math.round(Math.PI * 11 * 11),
    defaultSlices: 6,
    defaultPriceEur: 9,
  },
  {
    id: "mediana",
    label: 'Mediana (30 cm / 12")',
    diameterCm: 30,
    areaCm2: Math.round(Math.PI * 15 * 15),
    defaultSlices: 8,
    defaultPriceEur: 13,
  },
  {
    id: "familiar",
    label: 'Familiar (36 cm / 14")',
    diameterCm: 36,
    areaCm2: Math.round(Math.PI * 18 * 18),
    defaultSlices: 8,
    defaultPriceEur: 17,
  },
  {
    id: "xxl",
    label: 'XXL / Party (40 cm / 16")',
    diameterCm: 40,
    areaCm2: Math.round(Math.PI * 20 * 20),
    defaultSlices: 10,
    defaultPriceEur: 20,
  },
  {
    id: "gigante",
    label: 'Gigante NY (45 cm / 18")',
    diameterCm: 45,
    areaCm2: Math.round(Math.PI * 22.5 * 22.5),
    defaultSlices: 12,
    defaultPriceEur: 24,
  },
  {
    id: "rectangular",
    label: "Molde Rectangular (30×40 cm)",
    diameterCm: 39,
    areaCm2: 1200,
    defaultSlices: 12,
    defaultPriceEur: 18,
  },
];

const EVENT_PRESETS: Array<{
  id: EventPresetId;
  icon: string;
  label: string;
  adults: number;
  children: number;
  appetite: AppetiteLevel;
  sides: SidesLevel;
  size: PizzaSizeId;
}> = [
  {
    id: "familiar",
    icon: "🏡",
    label: "Reunión Familiar",
    adults: 8,
    children: 4,
    appetite: "normal",
    sides: "ligero",
    size: "familiar",
  },
  {
    id: "infantil",
    icon: "🎂",
    label: "Cumpleaños Infantil",
    adults: 8,
    children: 14,
    appetite: "normal",
    sides: "cumple",
    size: "familiar",
  },
  {
    id: "amigos",
    icon: "⚽",
    label: "Fútbol / Amigos",
    adults: 10,
    children: 0,
    appetite: "hambriento",
    sides: "ninguno",
    size: "xxl",
  },
  {
    id: "empresa",
    icon: "💼",
    label: "Evento Empresa",
    adults: 24,
    children: 0,
    appetite: "normal",
    sides: "ligero",
    size: "xxl",
  },
];

// Baseline area eaten per person (cm² of pizza) — much more accurate than raw slice counts across sizes!
const ADULT_BASE_CM2: Record<AppetiteLevel, number> = {
  ligero: 270, // ~3 slices of 30 cm
  normal: 385, // ~4.3 slices of 30 cm / ~3 slices of 36 cm
  hambriento: 520, // ~5.8 slices of 30 cm / ~4 slices of 36 cm
};

const CHILD_BASE_CM2: Record<AppetiteLevel, number> = {
  ligero: 145,
  normal: 205,
  hambriento: 275,
};

const SIDES_MULTIPLIER: Record<SidesLevel, number> = {
  ninguno: 1.0,
  ligero: 0.88,
  abundante: 0.74,
  cumple: 0.82,
};

export default function PizzaCalculatorSuite({
  defaultTab = "cantidad",
}: {
  defaultTab?: "cantidad" | "superficie";
}) {
  const [activeTab, setActiveTab] = useState<"cantidad" | "superficie">(defaultTab);

  // Tab 1 state
  const [adults, setAdults] = useState(8);
  const [children, setChildren] = useState(4);
  const [appetite, setAppetite] = useState<AppetiteLevel>("normal");
  const [sides, setSides] = useState<SidesLevel>("ligero");
  const [sizeId, setSizeId] = useState<PizzaSizeId>("familiar");
  const [slicesPerPizza, setSlicesPerPizza] = useState(8);
  const [currency, setCurrency] = useState<"€" | "$">("€");
  const [unitPrice, setUnitPrice] = useState(17);
  const [budget, setBudget] = useState(100);
  const [copied, setCopied] = useState(false);

  // Tab 2 state (Surface & Price Comparator)
  const [optACount, setOptACount] = useState(2);
  const [optADiameter, setOptADiameter] = useState(30);
  const [optAPrice, setOptAPrice] = useState(24);
  const [optBCount, setOptBCount] = useState(1);
  const [optBDiameter, setOptBDiameter] = useState(40);
  const [optBPrice, setOptBPrice] = useState(20);

  const selectedSize = PIZZA_SIZES.find((s) => s.id === sizeId) || PIZZA_SIZES[2];

  const applyPreset = (p: (typeof EVENT_PRESETS)[number]) => {
    setAdults(p.adults);
    setChildren(p.children);
    setAppetite(p.appetite);
    setSides(p.sides);
    setSizeId(p.size);
    const sz = PIZZA_SIZES.find((s) => s.id === p.size) || PIZZA_SIZES[2];
    setSlicesPerPizza(sz.defaultSlices);
    setUnitPrice(sz.defaultPriceEur);
  };

  const onSizeChange = (nextId: PizzaSizeId) => {
    setSizeId(nextId);
    const sz = PIZZA_SIZES.find((s) => s.id === nextId) || PIZZA_SIZES[2];
    setSlicesPerPizza(sz.defaultSlices);
    setUnitPrice(sz.defaultPriceEur);
  };

  const orderResult = useMemo(() => {
    const totalGuests = Math.max(1, adults + children);
    const factor = SIDES_MULTIPLIER[sides];
    const neededCm2 =
      (adults * ADULT_BASE_CM2[appetite] + children * CHILD_BASE_CM2[appetite]) * factor;
    const exactPizzas = neededCm2 / selectedSize.areaCm2;
    const recommendedPizzas = Math.max(1, Math.ceil(exactPizzas + 0.15));
    const totalArea = recommendedPizzas * selectedSize.areaCm2;
    const totalSlices = recommendedPizzas * slicesPerPizza;
    const slicesPerAdult = Number(
      ((ADULT_BASE_CM2[appetite] * factor) / (selectedSize.areaCm2 / slicesPerPizza)).toFixed(1)
    );
    const slicesPerChild = Number(
      ((CHILD_BASE_CM2[appetite] * factor) / (selectedSize.areaCm2 / slicesPerPizza)).toFixed(1)
    );
    const estimatedTotal = recommendedPizzas * unitPrice;
    const costPerGuest = estimatedTotal / totalGuests;
    const homemadeTotal = recommendedPizzas * 3.4;
    const homemadeSavings = Math.max(0, estimatedTotal - homemadeTotal);
    const fitsBudget = budget <= 0 || estimatedTotal <= budget;

    // Smart flavor distribution (40% classic, 35% savory/meat, 25% veggie/special)
    const classicCount = Math.max(1, Math.round(recommendedPizzas * 0.42));
    const veggieCount = recommendedPizzas >= 3 ? Math.max(1, Math.round(recommendedPizzas * 0.22)) : 0;
    const savoryCount = Math.max(0, recommendedPizzas - classicCount - veggieCount);

    return {
      totalGuests,
      recommendedPizzas,
      totalSlices,
      totalArea,
      cm2PerGuest: Math.round(totalArea / totalGuests),
      slicesPerAdult,
      slicesPerChild,
      estimatedTotal,
      costPerGuest,
      homemadeTotal,
      homemadeSavings,
      fitsBudget,
      classicCount,
      savoryCount,
      veggieCount,
    };
  }, [adults, children, appetite, sides, selectedSize, slicesPerPizza, unitPrice, budget]);

  const compareResult = useMemo(() => {
    const areaAUnit = Math.PI * Math.pow(optADiameter / 2, 2);
    const areaBUnit = Math.PI * Math.pow(optBDiameter / 2, 2);
    const totalAreaA = Math.max(1, optACount) * areaAUnit;
    const totalAreaB = Math.max(1, optBCount) * areaBUnit;
    const costPer100A = optAPrice > 0 ? (optAPrice / totalAreaA) * 100 : 0;
    const costPer100B = optBPrice > 0 ? (optBPrice / totalAreaB) * 100 : 0;
    const cm2PerCurrencyA = optAPrice > 0 ? totalAreaA / optAPrice : 0;
    const cm2PerCurrencyB = optBPrice > 0 ? totalAreaB / optBPrice : 0;

    let winner: "A" | "B" | "tie" = "tie";
    let pctMoreValue = 0;
    if (Math.abs(costPer100A - costPer100B) > 0.01) {
      if (costPer100A < costPer100B) {
        winner = "A";
        pctMoreValue = Math.round(((cm2PerCurrencyA - cm2PerCurrencyB) / Math.max(1, cm2PerCurrencyB)) * 100);
      } else {
        winner = "B";
        pctMoreValue = Math.round(((cm2PerCurrencyB - cm2PerCurrencyA) / Math.max(1, cm2PerCurrencyA)) * 100);
      }
    }

    const areaDiffPct = Math.round(
      (Math.abs(totalAreaB - totalAreaA) / Math.min(totalAreaA, totalAreaB)) * 100
    );

    return {
      totalAreaA: Math.round(totalAreaA),
      totalAreaB: Math.round(totalAreaB),
      costPer100A,
      costPer100B,
      cm2PerCurrencyA: Math.round(cm2PerCurrencyA),
      cm2PerCurrencyB: Math.round(cm2PerCurrencyB),
      winner,
      pctMoreValue,
      areaDiffPct,
      largerOption: totalAreaB >= totalAreaA ? "B" : "A",
    };
  }, [optACount, optADiameter, optAPrice, optBCount, optBDiameter, optBPrice]);

  const copySummary = () => {
    const text = `Pedido calculado en CuantaPizzaPido.com: ${orderResult.recommendedPizzas} pizzas (${selectedSize.label}) para ${adults} adultos y ${children} niños (${orderResult.totalSlices} porciones). Sabores: ${orderResult.classicCount} clásicas, ${orderResult.savoryCount} especiales, ${orderResult.veggieCount} vegetarianas. Total aprox.: ${currency}${orderResult.estimatedTotal.toFixed(0)}.`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  return (
    <section
      id="calculadora"
      className="scroll-mt-24 rounded-[2rem] border-2 border-[#E4D2C3] bg-white p-5 shadow-[0_24px_60px_-28px_rgba(74,38,24,0.28)] sm:p-8"
    >
      {/* Top Mode Switcher Tabs */}
      <div className="flex flex-col gap-4 border-b border-[#EFE1D4] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Herramienta Interactiva Gratuita</span>
          <h2 className="mt-1 font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
            {activeTab === "cantidad"
              ? "Calculadora de cuántas pizzas pedir"
              : "Comparador de tamaño y precio real (π · r²)"}
          </h2>
        </div>

        <div
          className="inline-flex rounded-full bg-[#F6ECE4] p-1"
          role="tablist"
          aria-label="Modo de calculadora de pizzas"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "cantidad"}
            onClick={() => setActiveTab("cantidad")}
            className={`rounded-full px-4 py-2 font-display text-xs font-extrabold transition-colors sm:text-sm ${
              activeTab === "cantidad"
                ? "bg-[#4A2618] text-white shadow-sm"
                : "text-[#5A3E2E] hover:text-[#4A2618]"
            }`}
          >
            🍕 Cuántas pizzas pedir
          </button>
          <button
            id="calculadora-superficie"
            type="button"
            role="tab"
            aria-selected={activeTab === "superficie"}
            onClick={() => setActiveTab("superficie")}
            className={`rounded-full px-4 py-2 font-display text-xs font-extrabold transition-colors sm:text-sm ${
              activeTab === "superficie"
                ? "bg-[#4A2618] text-white shadow-sm"
                : "text-[#5A3E2E] hover:text-[#4A2618]"
            }`}
          >
            📐 Qué tamaño sale más barato
          </button>
        </div>
      </div>

      {activeTab === "cantidad" ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* LEFT CONTROLS */}
          <div className="space-y-6 lg:col-span-7">
            {/* Quick Event Presets */}
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                1. Atajo rápido por tipo de evento
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {EVENT_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className="rounded-2xl border border-[#E4D2C3] bg-[#FAF2EA] px-3 py-2.5 text-left transition-all hover:border-[#D94E34] hover:bg-[#F6ECE4]"
                  >
                    <span className="text-lg">{p.icon}</span>
                    <p className="mt-1 font-display text-xs font-extrabold text-[#4A2618]">
                      {p.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Adults & Children Sliders */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#EFE1D4] bg-[#FAF2EA]/75 p-4">
                <div className="flex items-center justify-between">
                  <label htmlFor="cpp-adults" className="font-display text-sm font-extrabold text-[#4A2618]">
                    Adultos y jóvenes
                  </label>
                  <span className="rounded-full bg-[#4A2618] px-3 py-0.5 font-mono text-sm font-black text-white">
                    {adults}
                  </span>
                </div>
                <input
                  id="cpp-adults"
                  type="range"
                  min={0}
                  max={100}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D94E34]"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#7C5B48]">
                  <span>0</span>
                  <span>25</span>
                  <span>50</span>
                  <span>100</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EFE1D4] bg-[#FAF2EA]/75 p-4">
                <div className="flex items-center justify-between">
                  <label htmlFor="cpp-children" className="font-display text-sm font-extrabold text-[#4A2618]">
                    Niños (menores de 12)
                  </label>
                  <span className="rounded-full bg-[#D94E34] px-3 py-0.5 font-mono text-sm font-black text-white">
                    {children}
                  </span>
                </div>
                <input
                  id="cpp-children"
                  type="range"
                  min={0}
                  max={80}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D94E34]"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#7C5B48]">
                  <span>0</span>
                  <span>20</span>
                  <span>40</span>
                  <span>80</span>
                </div>
              </div>
            </div>

            {/* Diameter & Slices */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cpp-size" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  2. Tamaño / Diámetro de pizza
                </label>
                <select
                  id="cpp-size"
                  value={sizeId}
                  onChange={(e) => onSizeChange(e.target.value as PizzaSizeId)}
                  className="mt-1.5 w-full rounded-2xl border border-[#D8B29C] bg-[#FAF2EA] px-3.5 py-2.5 text-sm font-bold text-[#4A2618] focus:border-[#D94E34] focus:outline-none"
                >
                  {PIZZA_SIZES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label} — {s.areaCm2} cm²
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  3. Porciones por pizza
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {[6, 8, 10, 12].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setSlicesPerPizza(n)}
                      className={`rounded-xl py-2.5 font-mono text-xs font-extrabold transition-colors ${
                        slicesPerPizza === n
                          ? "bg-[#4A2618] text-white"
                          : "border border-[#E4D2C3] bg-[#FAF2EA] text-[#4A2618] hover:bg-[#F6ECE4]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Appetite & Sides */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  4. Apetito del grupo
                </p>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {[
                    { id: "ligero", label: "Ligero" },
                    { id: "normal", label: "Normal" },
                    { id: "hambriento", label: "Alto" },
                  ].map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAppetite(a.id as AppetiteLevel)}
                      className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors ${
                        appetite === a.id
                          ? "bg-[#D94E34] text-white"
                          : "border border-[#E4D2C3] bg-[#FAF2EA] text-[#4A2618]"
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="cpp-sides" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  5. Acompañamientos
                </label>
                <select
                  id="cpp-sides"
                  value={sides}
                  onChange={(e) => setSides(e.target.value as SidesLevel)}
                  className="mt-1.5 w-full rounded-2xl border border-[#D8B29C] bg-[#FAF2EA] px-3.5 py-2.5 text-sm font-bold text-[#4A2618] focus:border-[#D94E34] focus:outline-none"
                >
                  <option value="ninguno">Solo pizza (plato único)</option>
                  <option value="ligero">Entrantes ligeros / ensalada</option>
                  <option value="abundante">Alitas, pan de ajo y picoteo abundante</option>
                  <option value="cumple">Cumpleaños con snacks y tarta</option>
                </select>
              </div>
            </div>

            {/* Budget & Unit Price */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  Moneda
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {(["€", "$"] as const).map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => setCurrency(sym)}
                      className={`rounded-xl py-2 font-mono text-sm font-extrabold ${
                        currency === sym
                          ? "bg-[#4A2618] text-white"
                          : "border border-[#E4D2C3] bg-[#FAF2EA] text-[#4A2618]"
                      }`}
                    >
                      {sym === "€" ? "EUR (€)" : "USD ($)"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="cpp-price" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  Precio/pizza ({currency})
                </label>
                <input
                  id="cpp-price"
                  type="number"
                  min={1}
                  max={100}
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-xl border border-[#D8B29C] bg-[#FAF2EA] px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                />
              </div>
              <div>
                <label htmlFor="cpp-budget" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5B48]">
                  Presupuesto ({currency})
                </label>
                <input
                  id="cpp-budget"
                  type="number"
                  min={0}
                  max={5000}
                  value={budget}
                  onChange={(e) => setBudget(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-xl border border-[#D8B29C] bg-[#FAF2EA] px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT RESULT PANEL */}
          <div className="flex flex-col justify-between rounded-[1.75rem] bg-[#4A2618] p-6 text-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#E8C4AE]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8C4AE]">
                  Resultado exacto ({orderResult.totalGuests} invitados)
                </span>
                <span className="font-mono text-xs font-bold text-[#E8B85A]">
                  {orderResult.cm2PerGuest} cm² / persona
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-condensed text-7xl font-black leading-none text-white">
                  {orderResult.recommendedPizzas}
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-[#E8C4AE]">
                    {orderResult.recommendedPizzas === 1 ? "pizza recomendada" : "pizzas recomendadas"}
                  </p>
                  <p className="text-xs text-[#F6ECE4]/80">
                    {selectedSize.label} · {orderResult.totalSlices} porciones totales
                  </p>
                </div>
              </div>

              {/* Per-guest breakdown */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-white/8 p-3">
                  <p className="font-mono text-[10px] uppercase text-[#E8C4AE]">Por adulto</p>
                  <p className="mt-0.5 font-display text-lg font-black text-white">
                    ~{orderResult.slicesPerAdult} porciones
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 p-3">
                  <p className="font-mono text-[10px] uppercase text-[#E8C4AE]">Por niño</p>
                  <p className="mt-0.5 font-display text-lg font-black text-white">
                    ~{orderResult.slicesPerChild} porciones
                  </p>
                </div>
              </div>

              {/* Flavor distribution recommendation */}
              <div className="mt-5 rounded-2xl border border-white/12 bg-white/6 p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E8B85A]">
                  Reparto inteligente de sabores (sin sobras)
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#F6ECE4]">
                  <li>
                    • <strong>{orderResult.classicCount} Clásicas</strong> (Margarita, Jamón y Queso
                    o Cuatro Quesos)
                  </li>
                  {orderResult.savoryCount > 0 && (
                    <li>
                      • <strong>{orderResult.savoryCount} Especiales</strong> (Pepperoni, Barbacoa o
                      Prosciutto e Funghi)
                    </li>
                  )}
                  {orderResult.veggieCount > 0 && (
                    <li>
                      • <strong>{orderResult.veggieCount} Vegetariana / Cortesía</strong> (Verduras
                      asadas o sin lactosa/gluten)
                    </li>
                  )}
                </ul>
              </div>

              {/* Budget & Homemade comparison */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#34190F] px-4 py-3 text-xs">
                <div>
                  <p className="text-[#E8C4AE]">
                    Total estimado:{" "}
                    <strong className="text-base text-white">
                      {currency}
                      {orderResult.estimatedTotal.toFixed(0)}
                    </strong>{" "}
                    ({currency}
                    {orderResult.costPerGuest.toFixed(2)}/persona)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#E8B85A]">
                    Haciéndolas en casa ahorras aprox. {currency}
                    {orderResult.homemadeSavings.toFixed(0)} en esta reunión.
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                    orderResult.fitsBudget
                      ? "bg-[#3E6B43] text-white"
                      : "bg-[#D94E34] text-white"
                  }`}
                >
                  {orderResult.fitsBudget ? "En presupuesto" : "Supera presupuesto"}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-white/15 pt-4">
              <button
                type="button"
                onClick={copySummary}
                className="w-full rounded-full border border-white/25 bg-white/10 py-2.5 font-display text-xs font-extrabold text-white transition-colors hover:bg-white/20"
              >
                {copied ? "✓ Resumen copiado para WhatsApp" : "📋 Copiar pedido para el grupo"}
              </button>

              <div className="flex flex-col gap-2 rounded-2xl bg-[#FAF2EA] p-3.5 text-[#4A2618]">
                <p className="text-xs font-bold">
                  🔥 ¿Prefieres hornear en casa y amortizar tu horno en 3 reuniones?
                </p>
                <AmazonButton
                  queryES="G3 Ferrari Delizia G10006 horno pizza 400 grados"
                  queryUS="G3 Ferrari Delizia electric pizza oven 400C"
                  label="Ver Horno 400 °C en Amazon"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: GEOMETRIC SURFACE & PRICE COMPARATOR (π·r²) */
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Option A */}
            <div className="rounded-3xl border-2 border-[#E4D2C3] bg-[#FAF2EA] p-5">
              <span className="inline-flex rounded-full bg-[#4A2618] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                Opción A
              </span>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Cantidad de pizzas
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={optACount}
                    onChange={(e) => setOptACount(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Diámetro de cada pizza (cm)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={60}
                    value={optADiameter}
                    onChange={(e) => setOptADiameter(Math.max(15, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Precio total Opción A ({currency})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={optAPrice}
                    onChange={(e) => setOptAPrice(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-white p-3 text-xs">
                <p className="font-bold text-[#4A2618]">
                  Superficie total: <span className="font-mono">{compareResult.totalAreaA} cm²</span>
                </p>
                <p className="mt-1 text-[#5A3E2E]">
                  Coste por 100 cm²:{" "}
                  <strong className="font-mono">
                    {currency}
                    {compareResult.costPer100A.toFixed(2)}
                  </strong>
                </p>
              </div>
            </div>

            {/* Option B */}
            <div className="rounded-3xl border-2 border-[#D94E34]/35 bg-[#FAF2EA] p-5">
              <span className="inline-flex rounded-full bg-[#D94E34] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                Opción B
              </span>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Cantidad de pizzas
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={optBCount}
                    onChange={(e) => setOptBCount(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Diámetro de cada pizza (cm)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={60}
                    value={optBDiameter}
                    onChange={(e) => setOptBDiameter(Math.max(15, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-[#7C5B48]">
                    Precio total Opción B ({currency})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={optBPrice}
                    onChange={(e) => setOptBPrice(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-xl border border-[#D8B29C] bg-white px-3 py-2 font-mono text-sm font-bold text-[#4A2618]"
                  />
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-white p-3 text-xs">
                <p className="font-bold text-[#4A2618]">
                  Superficie total: <span className="font-mono">{compareResult.totalAreaB} cm²</span>
                </p>
                <p className="mt-1 text-[#5A3E2E]">
                  Coste por 100 cm²:{" "}
                  <strong className="font-mono">
                    {currency}
                    {compareResult.costPer100B.toFixed(2)}
                  </strong>
                </p>
              </div>
            </div>
          </div>

          {/* Geometric Verdict Panel */}
          <div className="flex flex-col justify-between rounded-[1.75rem] bg-[#4A2618] p-6 text-white lg:col-span-5">
            <div>
              <span className="rounded-full bg-[#E8B85A]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#E8B85A]">
                Veredicto Matemático (A = π · r²)
              </span>
              <h3 className="mt-4 font-display text-2xl font-black text-white">
                {compareResult.winner === "tie"
                  ? "Empate técnico por cm²"
                  : `Gana la Opción ${compareResult.winner}: +${compareResult.pctMoreValue}% más pizza por tu dinero`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E8C4AE]">
                Con la <strong>Opción A</strong> obtienes{" "}
                <strong className="text-white">{compareResult.cm2PerCurrencyA} cm²</strong> por cada{" "}
                {currency}1, frente a{" "}
                <strong className="text-white">{compareResult.cm2PerCurrencyB} cm²</strong> por{" "}
                {currency}1 en la <strong>Opción B</strong>.
              </p>

              {/* Visual scaled pizza circles */}
              <div className="mt-6 flex items-center justify-around rounded-2xl bg-white/8 p-4">
                <div className="flex flex-col items-center">
                  <div
                    className="flex items-center justify-center rounded-full border-4 border-[#E8C4AE] bg-[#D94E34]/80 font-mono text-xs font-black text-white"
                    style={{
                      width: `${Math.max(46, Math.min(96, optADiameter * 2))}px`,
                      height: `${Math.max(46, Math.min(96, optADiameter * 2))}px`,
                    }}
                  >
                    {optADiameter}cm
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-[#E8C4AE]">
                    A: {optACount}× ({compareResult.totalAreaA} cm²)
                  </span>
                </div>
                <span className="font-condensed text-2xl font-black text-[#E8B85A]">VS</span>
                <div className="flex flex-col items-center">
                  <div
                    className="flex items-center justify-center rounded-full border-4 border-white bg-[#E8B85A]/85 font-mono text-xs font-black text-[#4A2618]"
                    style={{
                      width: `${Math.max(46, Math.min(96, optBDiameter * 2))}px`,
                      height: `${Math.max(46, Math.min(96, optBDiameter * 2))}px`,
                    }}
                  >
                    {optBDiameter}cm
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-[#E8C4AE]">
                    B: {optBCount}× ({compareResult.totalAreaB} cm²)
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-[#FAF2EA] p-4 text-[#4A2618]">
              <p className="text-xs font-bold">
                🍕 Consejo: si pides pizzas de 40 cm o las horneas en casa, una piedra de cordierita
                de 38×30 cm te permite hornear formato familiar en tu horno actual.
              </p>
              <div className="mt-3">
                <AmazonButton
                  queryES="Unicook piedra refractaria pizza cordierita 38x30"
                  queryUS="Unicook heavy duty cordierite pizza stone"
                  label="Ver Piedra de Cordierita en Amazon"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
