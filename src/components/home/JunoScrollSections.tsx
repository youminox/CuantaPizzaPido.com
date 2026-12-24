import Link from "next/link";

const FEATURE_CARDS = [
  {
    title: "MÁS PRECISIÓN",
    desc: "Separa adultos y niños, ajusta el nivel de apetito y descuenta entrantes o tarta para clavar el pedido exacto.",
    tilt: "-rotate-2",
    doodle: "wave",
  },
  {
    title: "MÁS SUPERFICIE",
    desc: "Una pizza de 40 cm tiene 1.256 cm² frente a 707 cm² de una de 30 cm: un 77% más de pizza por casi el mismo precio.",
    tilt: "rotate-2",
    doodle: "zigzag",
  },
  {
    title: "MÁS CRUJIENTE",
    desc: "Analizamos hornos reales de 400–500 °C, aceros conductores de 6 mm y piedras de cordierita para pizzería en casa.",
    tilt: "-rotate-2",
    doodle: "heart",
  },
  {
    title: "MENOS GASTO",
    desc: "Controla tu presupuesto por persona, evita pedir cajas de más y compara cuánto ahorras horneando en casa.",
    tilt: "rotate-2",
    doodle: "cross",
  },
] as const;

function DoodleMark({ kind }: { kind: "wave" | "zigzag" | "heart" | "cross" }) {
  if (kind === "wave") {
    return (
      <svg viewBox="0 0 64 14" className="h-3.5 w-14 text-white" fill="none" aria-hidden="true">
        <path
          d="M2 7 Q 10 1, 18 7 T 34 7 T 50 7 T 62 7"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "zigzag") {
    return (
      <svg viewBox="0 0 64 14" className="h-3.5 w-14 text-white" fill="none" aria-hidden="true">
        <path
          d="M2 11 L12 3 L22 11 L32 3 L42 11 L52 3 L62 11"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" aria-hidden="true">
        <path
          d="M12 20.5 C12 20.5 3.5 14.8 3.5 8.8 A4.8 4.8 0 0 1 12 5.8 A4.8 4.8 0 0 1 20.5 8.8 C20.5 14.8 12 20.5 12 20.5 Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" aria-hidden="true">
      <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default function JunoScrollSections() {
  return (
    <>
      {/* JUNO EFFECT 3: Curved White Ribbon + 4 Tilted Warm Terracotta Feature Cards */}
      <section id="por-que-aciertas" className="relative overflow-hidden py-16 sm:py-20">
        {/* Thick White Curved Ribbon Path behind cards */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        >
          <path
            d="M-60 95 C 240 20, 420 350, 740 210 C 1020 85, 1210 340, 1500 180"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>

        <div className="wrap relative z-10">
          <div className="mx-auto max-w-2xl text-center" data-reveal="">
            <span className="eyebrow">Ingeniería de Eventos y Horneado</span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
              Cuatro reglas para no fallar nunca con la pizza
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CARDS.map((card, i) => (
              <div
                key={card.title}
                data-reveal=""
                data-reveal-delay={String(i % 4)}
                className={`juno-tilt-card ${card.tilt} flex flex-col items-center p-6 text-center`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4A2618]/12 text-[#4A2618]">
                  <span className="font-mono text-sm font-black">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-condensed text-3xl font-black uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(74,38,24,0.18)]">
                  {card.title}
                </h3>
                <div className="mt-2 flex justify-center">
                  <DoodleMark kind={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#4A2618]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JUNO EFFECT 4: "Pizza, justo como la quieres. ¿Cuál es tu plan hoy?" 3-Style Lineup */}
      <section className="relative overflow-hidden border-y border-[#E4D2C3] bg-[#FBF4EC] py-16 sm:py-22">
        {/* Soft Floating Blurred Culinary Accents around frame edges (Basil / Cherry Tomato / Mozzarella) */}
        <div
          aria-hidden="true"
          className="herb-float-slow pointer-events-none absolute -left-8 top-12 hidden h-28 w-28 rounded-full bg-[#D94E34]/25 blur-xl md:block"
        />
        <div
          aria-hidden="true"
          className="herb-float-slow pointer-events-none absolute right-6 top-16 hidden h-24 w-24 rounded-full bg-[#3E6B43]/25 blur-xl md:block"
          style={{ animationDelay: "1.8s" }}
        />
        <div
          aria-hidden="true"
          className="herb-float-slow pointer-events-none absolute bottom-10 right-16 hidden h-32 w-32 rounded-full bg-[#E8B85A]/30 blur-xl md:block"
          style={{ animationDelay: "3.1s" }}
        />

        <div className="wrap relative z-10">
          <div className="mx-auto max-w-3xl text-center" data-reveal="">
            <h2 className="font-display text-3xl font-black tracking-tight text-[#4A2618] sm:text-5xl">
              Pizza, justo como la quieres.
            </h2>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#C99170] sm:text-4xl">
              ¿Cuál es tu plan hoy?
            </p>
          </div>

          <div className="mt-12 grid items-end gap-6 lg:grid-cols-3">
            {/* Left Companion Card */}
            <div data-reveal="" className="flex flex-col items-center">
              <div className="mb-3 flex items-center gap-2">
                <span className="font-script text-xl font-bold text-[#4A2618]">
                  Cumpleaños y Eventos
                </span>
                <span className="font-script text-xl text-[#4A2618]">↘</span>
              </div>
              <Link
                href="/eventos-y-servicio-pizza/"
                className="juno-card group flex w-full flex-col items-center p-6 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F6ECE4] text-3xl transition-transform group-hover:scale-110">
                  🎉
                </span>
                <h3 className="mt-4 font-display text-xl font-black text-[#4A2618]">
                  Fiestas, Oficinas y Grupos
                </h3>
                <p className="mt-2 text-sm text-[#5A3E2E]">
                  Guías para 10, 20, 50 o 100 invitados, mesas exteriores Keter Unity XL, bolsas
                  térmicas y tapetes calentadores.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34]">
                  Explorar eventos →
                </span>
              </Link>
            </div>

            {/* Center Hero Style Card (Larger, Foreground — Juno Center Focus) */}
            <div data-reveal="" data-reveal-delay="1" className="flex flex-col items-center">
              <span className="mb-3 rounded-full bg-[#4A2618] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E8C4AE]">
                ★ Más buscado en Amazon
              </span>
              <Link
                href="/hornos-pizza-exterior/"
                className="group relative flex w-full flex-col items-center rounded-[2rem] border-2 border-[#4A2618]/15 bg-gradient-to-b from-[#E8C4AE] to-[#DFB49A] p-8 text-center shadow-[0_24px_50px_-20px_rgba(74,38,24,0.35)] transition-transform hover:-translate-y-1.5"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#4A2618] text-4xl shadow-md transition-transform group-hover:rotate-6">
                  🔥
                </span>
                <h3 className="mt-5 font-condensed text-3xl font-black uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(74,38,24,0.2)]">
                  Hornos 400–500 °C
                </h3>
                <p className="mt-2 text-sm font-medium text-[#4A2618]">
                  Comparativas reales de Ooni Koda 16, Gozney Roccbox, Witt ETNA Rotante, G3 Ferrari
                  Delizia y Ariete 909 para interior y exterior.
                </p>
                <span className="mt-5 rounded-full bg-[#4A2618] px-5 py-2.5 font-display text-xs font-extrabold text-white">
                  Ver mejores hornos →
                </span>
              </Link>
            </div>

            {/* Right Companion Card */}
            <div data-reveal="" data-reveal-delay="2" className="flex flex-col items-center">
              <div className="mb-3 flex items-center gap-2">
                <span className="font-script text-xl text-[#4A2618]">↙</span>
                <span className="font-script text-xl font-bold text-[#4A2618]">
                  Piedras, Acero y Detroit
                </span>
              </div>
              <Link
                href="/piedras-y-aceros-pizza/"
                className="juno-card group flex w-full flex-col items-center p-6 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F6ECE4] text-3xl transition-transform group-hover:scale-110">
                  🪨
                </span>
                <h3 className="mt-4 font-display text-xl font-black text-[#4A2618]">
                  Horno de Casa al Máximo
                </h3>
                <p className="mt-2 text-sm text-[#5A3E2E]">
                  Piedras de cordierita de 15 mm, planchas Baking Steel, moldes Detroit LloydPans y
                  masas de fermentación en frío.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#D94E34]">
                  Ver piedras y aceros →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
