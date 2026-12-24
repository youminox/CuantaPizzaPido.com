import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Datos identificativos del titular legal y canales oficiales de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16 space-y-6">
      <span className="eyebrow">Identificación Legal</span>
      <h1 className="font-display text-3xl font-black text-[#4A2618] sm:text-4xl">
        Aviso Legal y Contacto — {SITE_DOMAIN}
      </h1>

      <div className="juno-card space-y-4 p-6 text-sm leading-relaxed text-[#5A3E2E] sm:p-8">
        <p>
          <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Propietario y Titular Legal:</strong>{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.fullName}
          </Link>
        </p>
        <p>
          <strong>Domicilio:</strong> {LEGAL_OWNER.city}
        </p>
        <p>
          <strong>Correo electrónico de contacto oficial:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-mono font-bold text-[#D94E34] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
        <p>
          Para consultas editoriales, avisos de corrección, ejercicio de derechos de privacidad o
          comunicaciones legales relacionadas con {SITE_DOMAIN}, escribe directamente al correo
          indicado.
        </p>
      </div>
    </div>
  );
}
