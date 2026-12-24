import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="wrap py-20 text-center">
      <span className="eyebrow">Error 404</span>
      <h1 className="mt-2 font-display text-4xl font-black text-[#4A2618]">
        Esta porción no está en el horno
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#5A3E2E]">
        La URL que buscas no existe o fue movida dentro de {SITE_DOMAIN}. Usa nuestra calculadora de
        pizzas o explora las 7 categorías principales.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-espresso text-sm">
          Volver a la Home
        </Link>
        <Link href="/calculadora/" className="btn btn-cream text-sm">
          Abrir Calculadora
        </Link>
      </div>
    </section>
  );
}
