import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { login } from '@/routes';
import type { PublicCompany } from './types';

const fallbackIntro =
  'Llantas, repuestos y servicio técnico con atención personalizada. Calidad y confianza para tu vehículo.';

export function Hero({ company }: { company: PublicCompany }) {
  return (
    <section
      id="inicio"
      className={`relative isolate overflow-hidden ${company.hero_image_url ? 'bg-black' : 'public-hero'}`}
    >
      {company.hero_image_url ? (
        <>
          <img
            src={company.hero_image_url}
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
            fetchPriority="high"
            width={1600}
            height={900}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/60 to-black/30"
          />
        </>
      ) : null}
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">{company.name}</p>
        <h1 className="display-title max-w-3xl text-5xl text-white sm:text-6xl md:text-7xl">
          Tu camino,
          <br />
          nuestra prioridad.
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/85 sm:text-lg">{company.mission ?? fallbackIntro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={login()}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Acceder al sistema <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="#productos"
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Ver productos <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="tread-band h-2 w-full" />
    </section>
  );
}
