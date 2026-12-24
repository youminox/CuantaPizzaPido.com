import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Cómo calculamos raciones reales de pizza y cómo investigamos, comparamos y evaluamos hornos, piedras refractarias y utensilios en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16 space-y-8">
      <div>
        <span className="eyebrow">Transparencia y Metodología · {SITE_DOMAIN}</span>
        <h1 className="mt-2 font-display text-3xl font-black text-[#4A2618] sm:text-5xl">
          Cómo investigamos y evaluamos los productos y cálculos en {SITE_DOMAIN}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5A3E2E]">
          {SITE_DOMAIN} es una publicación independiente en español propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.fullName}
          </Link>{" "}
          (Lima, Perú). Nuestro objetivo es doble: ayudarte a planificar con exactitud cuántas
          pizzas pedir en cualquier reunión y ofrecerte comparativas técnicas honestas sobre hornos,
          piedras refractarias, aceros, palas y utensilios reales disponibles en Amazon.
        </p>
      </div>

      <section className="juno-card space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-black text-[#4A2618]">
          1. Rigor matemático en nuestras calculadoras
        </h2>
        <p className="text-sm leading-relaxed text-[#5A3E2E]">
          En lugar de basarnos en reglas aproximadas por número de porciones (que cambian radicalmente
          entre una pizza de 28 cm y una de 40 cm), nuestra calculadora trabaja sobre superficie
          real en centímetros cuadrados (A = π · r²), ajustando el consumo medio por adulto, niño,
          nivel de apetito y presencia de acompañamientos o tarta.
        </p>
      </section>

      <section className="juno-card space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-black text-[#4A2618]">
          2. Cómo evaluamos hornos, piedras y utensilios de Amazon
        </h2>
        <ul className="space-y-2.5 text-sm text-[#5A3E2E]">
          <li>
            • <strong>Verificación de catálogo real:</strong> Solo analizamos marcas y modelos con
            existencia comprobada en Amazon España y Amazon Estados Unidos/Latinoamérica.
          </li>
          <li>
            • <strong>Parámetros térmicos y constructivos medibles:</strong> Contrastamos temperatura
            máxima real (400 °C–500 °C), espesor y material de la piedra (cordierita vs acero al
            carbono vs aluminio anodizado), potencia en vatios/BTU y dimensiones útiles de boca.
          </li>
          <li>
            • <strong>Pros y contras honestos:</strong> Señalamos limitaciones reales (tiempos de
            precalentamiento, restricciones de uso en interiores, necesidad de regulador de gas o
            curado del acero) antes de recomendar cualquier compra.
          </li>
        </ul>
      </section>

      <section className="juno-card space-y-3 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-black text-[#4A2618]">3. Contacto editorial</h2>
        <p className="text-sm leading-relaxed text-[#5A3E2E]">
          Titular: <strong>{LEGAL_OWNER.fullName}</strong> · Domicilio: {LEGAL_OWNER.city} · Correo
          electrónico:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-mono font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
