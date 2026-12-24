"use client";

import Link from "next/link";
import { openChat } from "@/lib/chat-constants";

export default function JunoPizzaHero({
  publishedCount,
  photoCount,
}: {
  publishedCount: number;
  photoCount: number;
}) {
  return (
    <>
      <section className="juno-hero-stage relative pb-14 pt-6 sm:pb-20 sm:pt-10">
        <div className="wrap relative z-10">
          {/* Oversized centered rounded wordmark (Juno signature anchor) */}
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F6ECE4]/85 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A2618] shadow-sm">
              <span>🍕 España &amp; Latinoamérica</span>
              <span>·</span>
              <span>{publishedCount} guías y comparativas activas hoy</span>
            </span>
            <p
              aria-hidden="true"
              className="mt-2 select-none font-display text-[clamp(3rem,9.5vw,6.8rem)] font-black leading-[0.88] tracking-[-0.05em] text-[#4A2618]"
            >
              cuántapizza
            </p>
          </div>

          {/* Main 2-column Juno Hero Composition: Left Ring + Tilted Pizza / Right Stacked Headline */}
          <div className="mt-6 grid items-center gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-8">
            {/* LEFT FOCAL ZONE: Thick White Ring + Tilted Artisanal Pizza on Peel + 3 Cascading Cream Stat Bubbles */}
            <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center py-6 lg:col-span-6">
              {/* Handwritten annotation + curved hand-drawn arrow (top-left) */}
              <div className="pointer-events-none absolute -top-2 left-0 z-30 sm:left-4">
                <p className="font-script text-xl font-bold leading-tight text-[#4A2618] sm:text-2xl">
                  Cálculo exacto.
                  <br />
                  Cero hambre, cero sobras.
                </p>
                <svg
                  viewBox="0 0 88 52"
                  className="ml-8 mt-0.5 h-10 w-16 text-[#4A2618]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 6 C 22 30, 48 38, 76 34"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 26 L78 34 L67 42"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* 3 Cascading Circular Warm-Cream Stat Badges hugging the left arc */}
              <div className="absolute left-0 top-24 z-30 flex flex-col gap-3 sm:left-1 sm:top-24">
                <div className="badge-float flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border-2 border-white/80 bg-[#F6ECE4]/95 p-2 text-center shadow-lg sm:h-[96px] sm:w-[96px]">
                  <span className="font-condensed text-2xl font-black leading-none text-[#4A2618]">
                    3–4
                  </span>
                  <span className="mt-0.5 text-[10px] font-bold leading-tight text-[#5A3E2E]">
                    porciones adulto
                  </span>
                </div>
                <div
                  className="badge-float -ml-2 flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full border-2 border-white/80 bg-[#F6ECE4]/95 p-2 text-center shadow-lg sm:h-[98px] sm:w-[98px]"
                  style={{ animationDelay: "0.7s" }}
                >
                  <span className="font-condensed text-2xl font-black leading-none text-[#D94E34]">
                    π · r²
                  </span>
                  <span className="mt-0.5 text-[10px] font-bold leading-tight text-[#5A3E2E]">
                    ahorra hasta 38% cm²
                  </span>
                </div>
                <div
                  className="badge-float ml-2 flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border-2 border-white/80 bg-[#F6ECE4]/95 p-2 text-center shadow-lg sm:h-[96px] sm:w-[96px]"
                  style={{ animationDelay: "1.4s" }}
                >
                  <span className="font-condensed text-2xl font-black leading-none text-[#4A2618]">
                    500 °C
                  </span>
                  <span className="mt-0.5 text-[10px] font-bold leading-tight text-[#5A3E2E]">
                    hornos en 60 seg
                  </span>
                </div>
              </div>

              {/* Signature Thick White Circular Ring (#FFFFFF) */}
              <div className="relative ml-10 flex h-[285px] w-[285px] items-center justify-center rounded-full border-[14px] border-white shadow-[0_24px_55px_-20px_rgba(74,38,24,0.28)] sm:ml-14 sm:h-[340px] sm:w-[340px] sm:border-[18px]">
                {/* Soft inner ambient glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-white/35 via-transparent to-[#4A2618]/10"
                />

                {/* Tilted Artisanal Neapolitan Pizza on Perforated Peel breaking ring bounds */}
                <div className="pizza-float relative z-20 -my-12 w-[310px] sm:w-[375px]">
                  <svg
                    viewBox="0 0 380 430"
                    className="h-auto w-full drop-shadow-[0_28px_28px_rgba(74,38,24,0.34)]"
                    role="img"
                    aria-label="Pizza artesanal napolitana recién horneada sobre pala perforada"
                  >
                    <defs>
                      <radialGradient id="crustGrad" cx="45%" cy="40%" r="58%">
                        <stop offset="0%" stopColor="#F5C98B" />
                        <stop offset="68%" stopColor="#D8924C" />
                        <stop offset="92%" stopColor="#A95C2B" />
                        <stop offset="100%" stopColor="#7C3B1A" />
                      </radialGradient>
                      <radialGradient id="sauceGrad" cx="50%" cy="45%" r="55%">
                        <stop offset="0%" stopColor="#E14B32" />
                        <stop offset="75%" stopColor="#C1331E" />
                        <stop offset="100%" stopColor="#932112" />
                      </radialGradient>
                      <linearGradient id="peelMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F6ECE4" />
                        <stop offset="50%" stopColor="#DFC6B4" />
                        <stop offset="100%" stopColor="#B89780" />
                      </linearGradient>
                      <linearGradient id="woodHandle" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D3C22" />
                        <stop offset="50%" stopColor="#4A2618" />
                        <stop offset="100%" stopColor="#34190F" />
                      </linearGradient>
                    </defs>

                    {/* Perforated Pizza Peel Handle & Blade */}
                    <rect x="172" y="318" width="36" height="104" rx="14" fill="url(#woodHandle)" />
                    <circle cx="190" cy="400" r="5" fill="#E8C4AE" />
                    <path
                      d="M52 195 C52 95 105 42 190 42 C275 42 328 95 328 195 C328 282 280 330 226 336 L154 336 C100 330 52 282 52 195 Z"
                      fill="url(#peelMetal)"
                      stroke="#4A2618"
                      strokeOpacity="0.18"
                      strokeWidth="3"
                    />
                    {/* Peel perforation slots */}
                    <g fill="#4A2618" fillOpacity="0.22">
                      <rect x="150" y="308" width="18" height="6" rx="3" />
                      <rect x="181" y="308" width="18" height="6" rx="3" />
                      <rect x="212" y="308" width="18" height="6" rx="3" />
                    </g>

                    {/* Outer Blistered Neapolitan Crust (Cornicione) */}
                    <circle cx="190" cy="182" r="134" fill="url(#crustGrad)" />
                    {/* Authentic Leoparding Char Spots on Crust */}
                    <g fill="#4A2618" fillOpacity="0.62">
                      <ellipse cx="94" cy="108" rx="11" ry="6" transform="rotate(-35 94 108)" />
                      <ellipse cx="268" cy="96" rx="10" ry="5" transform="rotate(32 268 96)" />
                      <ellipse cx="305" cy="196" rx="9" ry="5" transform="rotate(80 305 196)" />
                      <ellipse cx="248" cy="296" rx="12" ry="5" transform="rotate(-24 248 296)" />
                      <ellipse cx="110" cy="284" rx="10" ry="5" transform="rotate(28 110 284)" />
                      <ellipse cx="68" cy="186" rx="8" ry="4.5" transform="rotate(75 68 186)" />
                      <circle cx="176" cy="58" r="5" />
                      <circle cx="294" cy="134" r="4.5" />
                    </g>

                    {/* San Marzano Tomato Sauce */}
                    <circle cx="190" cy="182" r="108" fill="url(#sauceGrad)" />

                    {/* Melted Fior di Latte Mozzarella Pools */}
                    <g fill="#FFF7E6" fillOpacity="0.94">
                      <ellipse cx="152" cy="136" rx="28" ry="20" transform="rotate(-18 152 136)" />
                      <ellipse cx="232" cy="144" rx="25" ry="19" transform="rotate(20 232 144)" />
                      <ellipse cx="196" cy="186" rx="32" ry="22" transform="rotate(8 196 186)" />
                      <ellipse cx="140" cy="212" rx="24" ry="18" transform="rotate(14 140 212)" />
                      <ellipse cx="236" cy="226" rx="26" ry="19" transform="rotate(-14 236 226)" />
                      <ellipse cx="182" cy="248" rx="22" ry="15" transform="rotate(-5 182 248)" />
                      <ellipse cx="194" cy="112" rx="20" ry="14" />
                    </g>
                    {/* Golden Melted Cheese Highlights */}
                    <g fill="#F0C264" fillOpacity="0.65">
                      <circle cx="150" cy="136" r="8" />
                      <circle cx="236" cy="145" r="7" />
                      <circle cx="198" cy="188" r="10" />
                      <circle cx="144" cy="215" r="7" />
                      <circle cx="230" cy="228" r="8" />
                    </g>

                    {/* Crispy Pepperoni / Soppressata Slices */}
                    <g>
                      {[
                        [134, 166],
                        [216, 118],
                        [250, 184],
                        [172, 224],
                        [216, 248],
                        [166, 108],
                        [116, 212],
                      ].map(([cx, cy], idx) => (
                        <g key={idx}>
                          <circle cx={cx} cy={cy} r="15" fill="#B52B1D" stroke="#7A180E" strokeWidth="2" />
                          <circle cx={cx - 4} cy={cy - 3} r="2.2" fill="#F5CFA0" fillOpacity="0.7" />
                          <circle cx={cx + 5} cy={cy + 3} r="1.8" fill="#F5CFA0" fillOpacity="0.7" />
                          <circle cx={cx + 2} cy={cy - 5} r="1.6" fill="#F5CFA0" fillOpacity="0.65" />
                        </g>
                      ))}
                    </g>

                    {/* Fresh Basil Leaves */}
                    <g fill="#3E6B43">
                      <ellipse cx="188" cy="164" rx="14" ry="7" transform="rotate(-32 188 164)" />
                      <ellipse cx="142" cy="194" rx="13" ry="6.5" transform="rotate(24 142 194)" />
                      <ellipse cx="238" cy="206" rx="13" ry="6.5" transform="rotate(-18 238 206)" />
                      <ellipse cx="196" cy="236" rx="12" ry="6" transform="rotate(16 196 236)" />
                      <ellipse cx="208" cy="138" rx="11" ry="5.5" transform="rotate(-48 208 138)" />
                    </g>

                    {/* Subtle Slice Guide Lines */}
                    <g stroke="#4A2618" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="4 4">
                      <line x1="190" y1="62" x2="190" y2="302" />
                      <line x1="70" y1="182" x2="310" y2="182" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Stacked Condensed Display H1 + Squiggle + Espresso Pill CTA */}
            <div className="flex flex-col items-start lg:col-span-6 lg:pl-4">
              <h1 className="font-condensed text-[clamp(3.3rem,7.2vw,5.9rem)] font-black uppercase leading-[0.88] tracking-[-0.02em]">
                <span className="block text-white drop-shadow-[0_4px_14px_rgba(74,38,24,0.16)]">
                  PIZZA
                </span>
                <span className="block text-[#4A2618]">EXACTA PARA</span>
                <span className="block text-[#4A2618]">TU REUNIÓN</span>
              </h1>

              <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#5A3E2E] sm:text-lg">
                Calcula en segundos cuántas pizzas pedir según adultos, niños, apetito,
                acompañamientos y presupuesto. Compara qué tamaño sale más barato por cm² y elige
                los mejores hornos, piedras y utensilios en Amazon.
              </p>

              {/* Hand-drawn White Wavy Squiggle Divider (Juno signature) */}
              <svg
                viewBox="0 0 220 18"
                className="mt-4 h-4 w-48 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10 Q 16 2, 29 10 T 55 10 T 81 10 T 107 10 T 133 10 T 159 10 T 185 10 T 215 10"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#calculadora"
                  data-magnetic=""
                  className="btn btn-espresso shine text-sm sm:text-base"
                >
                  <span>→ Calcular cuántas pizzas pedir</span>
                </a>
                <a href="#calculadora-superficie" className="btn btn-cream text-sm">
                  <span>Comparar tamaño €/cm²</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A3E2E]">
                <span className="rounded-full bg-white/55 px-3 py-1">✓ Cumpleaños infantiles</span>
                <span className="rounded-full bg-white/55 px-3 py-1">✓ Eventos empresariales</span>
                <span className="rounded-full bg-white/55 px-3 py-1">✓ Hornos Ooni, Gozney y G3 Ferrari</span>
              </div>
            </div>
          </div>

          {/* Juno Bottom Utility Pill Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#4A2618]/12 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openChat("¿Cuántas pizzas pido para 15 adultos y 5 niños?")}
                className="inline-flex items-center gap-2 rounded-full bg-[#4A2618] px-4 py-2 font-mono text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                <span>💬</span>
                <span>Asesor IA gratis</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#calculadora"
                className="rounded-full bg-[#D8B29C]/80 px-4 py-2 text-xs font-bold text-[#4A2618] transition-colors hover:bg-[#D8B29C]"
              >
                Calculadora
              </a>
              <a
                href="#por-que-aciertas"
                className="rounded-full bg-[#D8B29C]/80 px-4 py-2 text-xs font-bold text-[#4A2618] transition-colors hover:bg-[#D8B29C]"
              >
                Ventajas
              </a>
              <a
                href="#analisis-destacados"
                className="rounded-full bg-[#D8B29C]/80 px-4 py-2 text-xs font-bold text-[#4A2618] transition-colors hover:bg-[#D8B29C]"
              >
                Top {photoCount} Amazon
              </a>
            </div>

            <Link
              href="/guias/"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5EAE2] py-1.5 pl-4 pr-1.5 text-xs font-extrabold text-[#4A2618] shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <span>Ver las 7 categorías</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4A2618] text-white">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* JUNO SIGNATURE: Arched Deep-Espresso Curved Marquee Scroll Wipe */}
      <div className="relative -mt-5 overflow-hidden bg-[#FAF2EA] pb-4 pt-2">
        <div className="relative -mx-8 rotate-[-1.4deg] bg-[#4A2618] py-4 shadow-[0_14px_30px_-14px_rgba(74,38,24,0.65)] sm:py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-condensed text-lg font-extrabold uppercase tracking-[0.06em] text-[#E8C4AE] sm:text-xl"
                aria-hidden={k === 1}
              >
                {[
                  "Cálculo Exacto por Invitado",
                  "Comparador Geométrico €/cm²",
                  "Hornos Ooni · Gozney · Cozze",
                  "Eléctricos 400 °C G3 Ferrari & Ariete",
                  "Piedras de Cordierita & Baking Steel",
                  "Cumpleaños · Reuniones · Empresas",
                ].map((txt) => (
                  <span key={txt} className="flex items-center gap-6 whitespace-nowrap">
                    <span>{txt}</span>
                    <span className="text-[#E8B85A]">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="wrap mt-3 flex justify-end">
          <p className="font-script text-xl font-bold text-[#4A2618] sm:text-2xl">
            por qué acertarás siempre ↓
          </p>
        </div>
      </div>
    </>
  );
}
