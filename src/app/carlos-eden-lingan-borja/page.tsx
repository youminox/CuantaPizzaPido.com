import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: {
    absolute: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  },
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador, propietario legal y responsable editorial de CuantaPizzaPido.com, plataforma en español de cálculo de pizzas, ahorro por tamaño y equipamiento pizzero.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
    description:
      "Titularidad legal, transparencia editorial y trayectoria del fundador de CuantaPizzaPido.com.",
    siteName: SITE_DOMAIN,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${CANONICAL_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Fundador, Propietario Legal y Responsable Editorial de ${SITE_DOMAIN}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      knowsAbout: [
        "Cálculo de raciones de pizza para reuniones, cumpleaños y eventos empresariales",
        "Geometría aplicada al ahorro en tamaños de pizza (superficie π·r²)",
        "Hornos de pizza domésticos de gas, pellets y eléctricos de alta temperatura",
        "Piedras refractarias de cordierita, aceros para pizza y utensilios pizzeros",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <section className="juno-espresso-stage border-b border-white/10 py-14 sm:py-18">
        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#E8C4AE]">
            <Link href="/" className="transition-colors hover:text-white">
              Inicio
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-[#E8B85A]">Propietario y Dirección Editorial</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C4AE]/30 bg-[#E8C4AE]/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#E8C4AE]">
                Transparencia Editorial E-E-A-T · {SITE_DOMAIN}
              </span>
              <h1 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {LEGAL_OWNER.fullName}{" "}
                <span className="text-[#E8B85A]">({LEGAL_OWNER.publicName})</span>
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-[#F6ECE4]/90 sm:text-lg">
                Propietario legal, fundador y responsable editorial de{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong>, la plataforma independiente en
                español diseñada para calcular exactamente cuántas pizzas pedir en cualquier reunión
                y ayudarte a elegir hornos, piedras y utensilios con criterio real.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#E8B85A]">
                  Ficha Oficial de Titularidad
                </p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-[#E8C4AE]/80">Titular legal</dt>
                    <dd className="text-right font-bold text-white">{LEGAL_OWNER.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-[#E8C4AE]/80">Nombre público</dt>
                    <dd className="text-right font-bold text-[#E8B85A]">
                      {LEGAL_OWNER.publicName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-[#E8C4AE]/80">Domicilio</dt>
                    <dd className="text-right text-white">{LEGAL_OWNER.city}</dd>
                  </div>
                  <div className="flex justify-between gap-3 pt-0.5">
                    <dt className="text-[#E8C4AE]/80">Contacto directo</dt>
                    <dd className="text-right font-mono text-xs text-[#E8C4AE]">
                      <a
                        href={`mailto:${LEGAL_OWNER.email}`}
                        className="underline decoration-[#E8B85A] underline-offset-4 hover:text-white"
                      >
                        {LEGAL_OWNER.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="juno-card space-y-4 p-6 sm:p-8">
              <span className="eyebrow">Por qué creamos {SITE_DOMAIN}</span>
              <h2 className="font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
                Ayudarte a resolver tus dudas de cálculo, recetas y compra con total honestidad
              </h2>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                Cuando organizas un cumpleaños infantil, una reunión familiar o un encuentro de
                oficina, siempre surgen las mismas dos preguntas: cuántas pizzas pedir para que nadie
                se quede con hambre sin desperdiciar dinero, y si compensa pedir dos medianas o una
                familiar. Y cuando decides prepararlas en casa, elegir entre un horno de gas de
                500 °C, un horno eléctrico de encimera de 400 °C, una piedra de cordierita o un
                acero de cocción puede resultar confuso entre cientos de modelos distintos.
              </p>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                Creé <strong>{SITE_DOMAIN}</strong> con el propósito real de ofrecer herramientas
                matemáticas claras —nuestra calculadora por adulto/niño y nuestro comparador de
                superficie por cm²— junto con guías prácticas de masa y comparativas honestas de
                hornos, piedras, palas, bandejas y utensilios reales disponibles en Amazon España y
                Estados Unidos/Latinoamérica.
              </p>
            </section>

            <section className="juno-card space-y-4 p-6 sm:p-8">
              <span className="eyebrow">Trayectoria y Respaldo Empresarial</span>
              <h2 className="font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
                Quién está detrás: Charlie Lingan y su experiencia en proyectos digitales
              </h2>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                Soy <strong>{LEGAL_OWNER.fullName}</strong>, conocido profesionalmente como{" "}
                <strong>Charlie Lingan</strong>, emprendedor digital y estratega de proyectos web
                con sede en Lima, Perú. A lo largo de mi trayectoria he impulsado y dirigido
                iniciativas enfocadas en producto, comercio electrónico y soluciones prácticas para
                consumidores reales, respaldado por mi experiencia liderando proyectos como{" "}
                <strong>You Minox</strong>, <strong>Venzzio</strong> y <strong>Proflimsa</strong>.
              </p>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                Si quieres conocer más sobre mi trayectoria profesional, publicaciones y metodología
                de trabajo, puedes visitar mi web oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#D94E34] underline decoration-[#D94E34]/50 underline-offset-4 hover:text-[#4A2618]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </section>

            <section className="juno-card space-y-4 p-6 sm:p-8">
              <span className="eyebrow">Compromiso AdSense y Amazon Afiliados</span>
              <h2 className="font-display text-2xl font-black text-[#4A2618] sm:text-3xl">
                Transparencia editorial y contacto directo
              </h2>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                En <strong>{SITE_DOMAIN}</strong> aplicamos criterios editoriales independientes:
                ningún fabricante paga por aparecer en nuestras comparativas ni altera nuestras
                conclusiones. El proyecto se financia mediante publicidad contextual y el Programa de
                Afiliados de Amazon, indicando siempre con claridad cada enlace patrocinado con{" "}
                <code>rel=&quot;nofollow sponsored&quot;</code>.
              </p>
              <p className="text-sm leading-relaxed text-[#5A3E2E] sm:text-base">
                Si tienes cualquier duda sobre un cálculo de evento, sugerencia de corrección,
                consulta sobre un producto o solicitud legal, puedes escribirme directamente a{" "}
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-mono font-bold text-[#D94E34] underline underline-offset-4 hover:text-[#4A2618]"
                >
                  {LEGAL_OWNER.email}
                </a>
                .
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl bg-[#4A2618] p-6 text-white shadow-lg">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E8B85A]">
                Respaldo Profesional
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#F6ECE4]">
                <li className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-display font-extrabold text-white">You Minox</p>
                  <p className="mt-1 text-xs text-[#E8C4AE]">
                    Dirección de marca, operación digital y experiencia de cliente.
                  </p>
                </li>
                <li className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-display font-extrabold text-white">Venzzio</p>
                  <p className="mt-1 text-xs text-[#E8C4AE]">
                    Comercio electrónico, catálogo y posicionamiento comercial.
                  </p>
                </li>
                <li className="rounded-2xl bg-white/8 p-3.5">
                  <p className="font-display font-extrabold text-white">Proflimsa</p>
                  <p className="mt-1 text-xs text-[#E8C4AE]">
                    Gestión empresarial, procesos operativos y soporte corporativo.
                  </p>
                </li>
              </ul>
            </div>

            <div className="juno-card p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C5B48]">
                Documentación Legal del Sitio
              </p>
              <ul className="mt-3 space-y-2 text-sm font-bold text-[#4A2618]">
                <li>
                  <Link href="/sobre-nosotros/" className="hover:text-[#D94E34]">
                    → Metodología editorial
                  </Link>
                </li>
                <li>
                  <Link href="/aviso-de-afiliados/" className="hover:text-[#D94E34]">
                    → Aviso de Afiliados de Amazon
                  </Link>
                </li>
                <li>
                  <Link href="/politica-de-privacidad/" className="hover:text-[#D94E34]">
                    → Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="/terminos-y-condiciones/" className="hover:text-[#D94E34]">
                    → Términos y Condiciones
                  </Link>
                </li>
                <li>
                  <Link href="/aviso-legal/" className="hover:text-[#D94E34]">
                    → Aviso Legal y Contacto
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
