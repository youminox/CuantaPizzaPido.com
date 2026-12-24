import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso`,
  description: `Condiciones generales de acceso, propiedad intelectual y uso de calculadoras y comparativas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosYCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16 space-y-6">
      <span className="eyebrow">Condiciones de Uso</span>
      <h1 className="font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
        Términos y Condiciones de {SITE_DOMAIN}
      </h1>

      <div className="juno-card space-y-5 p-6 text-sm leading-relaxed text-[#5A3E2E] sm:p-8">
        <p>
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.fullName}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.city}, email {LEGAL_OWNER.email}), atribuye la condición de
          usuario e implica la aceptación de estos términos.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          1. Carácter informativo de las calculadoras y guías
        </h2>
        <p>
          Los resultados de la calculadora de pizzas, las tablas de conversión de masa y las
          comparativas de hornos y utensilios tienen carácter orientativo y educativo. Antes de
          operar hornos de gas, pellets o alta temperatura eléctrica, sigue siempre el manual de
          seguridad oficial de cada fabricante.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          2. Propiedad intelectual
        </h2>
        <p>
          Todos los textos, código, diseño gráfico, calculadoras y tablas publicados en{" "}
          {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.fullName} y no pueden reproducirse masivamente sin
          autorización previa por escrito. Las marcas comerciales mencionadas (Ooni, Gozney, Cozze,
          G3 Ferrari, Ariete, LloydPans, Gi.Metal, Amazon, etc.) pertenecen a sus respectivos
          propietarios.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          3. Enlaces externos y responsabilidad
        </h2>
        <p>
          {SITE_DOMAIN} enlaza a comercios externos como Amazon.es y Amazon.com. No somos el vendedor
          directo de los productos ni gestionamos envíos, garantías o devoluciones, los cuales se
          rigen por las condiciones del comercio donde el usuario formalice su pedido.
        </p>
      </div>
    </div>
  );
}
