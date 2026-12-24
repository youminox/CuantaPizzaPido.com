import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad, uso de cookies, Google AdSense y tratamiento de datos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16 space-y-6">
      <span className="eyebrow">Protección de Datos</span>
      <h1 className="font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
        Política de Privacidad de {SITE_DOMAIN}
      </h1>

      <div className="juno-card space-y-5 p-6 text-sm leading-relaxed text-[#5A3E2E] sm:p-8">
        <p>
          En cumplimiento de la normativa aplicable de protección de datos personales, se informa que
          el sitio web <strong>{SITE_DOMAIN}</strong> es titularidad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.fullName}
          </Link>
          , domiciliado en {LEGAL_OWNER.city}, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-mono font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          1. Datos que recopilamos y finalidad
        </h2>
        <p>
          {SITE_DOMAIN} no requiere registro de usuarios para utilizar la calculadora de pizzas ni
          leer sus guías. Cuando utilizas voluntariamente nuestro chat de asistencia online o nos
          escribes por correo electrónico, procesamos únicamente el contenido de tu consulta y un
          identificador técnico anónimo de sesión con el fin de responder a tus dudas y mejorar la
          calidad del servicio.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          2. Publicidad de Google AdSense y enlaces de Amazon
        </h2>
        <p>
          Este sitio utiliza Google AdSense para mostrar anuncios y enlaces de afiliado hacia
          Amazon.es y Amazon.com. Terceros proveedores, incluido Google, utilizan cookies para
          mostrar anuncios relevantes basados en visitas anteriores del usuario a este u otros sitios
          web. Puedes gestionar o inhabilitar la publicidad personalizada desde la configuración de
          anuncios de Google.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          3. Preferencias locales del navegador
        </h2>
        <p>
          Almacenamos en <code>localStorage</code> únicamente tu preferencia de tienda Amazon (España
          o USA/Latam) y el identificador anónimo de sesión del chat para mejorar tu experiencia de
          navegación.
        </p>
        <h2 className="font-display text-xl font-black text-[#4A2618]">
          4. Ejercicio de derechos
        </h2>
        <p>
          Puedes solicitar el acceso, rectificación o supresión de cualquier dato asociado a tus
          consultas escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-mono font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
