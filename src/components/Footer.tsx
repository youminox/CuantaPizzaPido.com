import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#4A2618]/15 bg-[#34190F] text-[#F6ECE4]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8C4AE] font-display text-base font-black text-[#4A2618]">
                🍕
              </span>
              <span className="font-display text-xl font-black tracking-tight text-white">
                {SITE_DOMAIN}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#E8C4AE]/85">
              Plataforma independiente en español para calcular cuántas pizzas pedir en reuniones,
              cumpleaños y eventos empresariales, comparar el precio real por superficie (π·r²) y
              elegir hornos, piedras refractarias, aceros y utensilios en Amazon.
            </p>
            <p className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-[#F6ECE4]/80">
              En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
              cumplen los requisitos aplicables en Amazon España y Amazon Estados Unidos/Latam sin
              coste adicional para ti.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E8B85A]">
              Categorías Principales
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/${c.id}/`}
                    className="text-[#F6ECE4]/85 transition-colors hover:text-[#E8C4AE]"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E8B85A]">
              Herramientas y Transparencia Legal
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              <li>
                <Link href="/calculadora/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Calculadora de Pizzas
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Todas las Guías
                </Link>
              </li>
              <li>
                <Link href="/buscador/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Buscador Interno
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Aviso de Afiliados
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad/"
                  className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos-y-condiciones/"
                  className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="text-[#F6ECE4]/85 hover:text-[#E8C4AE]">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#E8C4AE]/85 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. Todos los derechos reservados. Contacto:{" "}
            <span className="font-mono text-white">{LEGAL_OWNER.email}</span> · {LEGAL_OWNER.city}.
          </p>
          <p className="font-semibold text-white">
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="underline decoration-[#E8B85A] underline-offset-4 transition-colors hover:text-[#E8B85A]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
