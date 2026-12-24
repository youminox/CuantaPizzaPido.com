import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Divulgación oficial de enlaces de afiliado de Amazon España y Amazon Estados Unidos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoDeAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16 space-y-6">
      <span className="eyebrow">Cumplimiento del Programa de Afiliados</span>
      <h1 className="font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
        Aviso de Afiliados de Amazon — {SITE_DOMAIN}
      </h1>

      <div className="juno-card space-y-4 p-6 text-sm leading-relaxed text-[#5A3E2E] sm:p-8">
        <p>
          <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.fullName}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.city}, correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-mono font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en el Amazon Services
          LLC Associates Program (Amazon.com), programas de publicidad para afiliados diseñados para
          ofrecer a los sitios web un modo de obtener comisiones por publicidad mediante enlaces a
          Amazon.es y Amazon.com.
        </p>
        <p>
          <strong>
            En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
            cumplen los requisitos aplicables.
          </strong>
        </p>
        <p>
          Comprar a través de nuestros enlaces no supone ningún sobrecoste ni cambio en el precio
          final del producto para el usuario. Todos los enlaces comerciales hacia Amazon están
          etiquetados técnicamente con <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las
          directrices oficiales de Google y del Acuerdo Operativo de Amazon Afiliados.
        </p>
        <p>
          Los precios, disponibilidad y condiciones de envío mostrados en Amazon pueden variar en
          cualquier momento. La información vigente será siempre la que aparezca directamente en la
          página del producto en Amazon en el momento de la compra.
        </p>
      </div>
    </div>
  );
}
