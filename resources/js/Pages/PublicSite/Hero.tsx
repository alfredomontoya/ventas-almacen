import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { login } from '@/routes';
import type { PublicCompany } from './types';
import { HeroTree } from './HeroTree';

const heroIntro =
  'Inspirado en el tajibo, árbol emblemático de Santa Cruz de la Sierra por su fortaleza y raíces profundas, Tajibo es un sistema ERP que integra ventas, inventario, compras y créditos para brindar a tu negocio una gestión sólida, ordenada y en crecimiento.';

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
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
        <div>
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">{company.name}</p>
          <p className="mb-4 max-w-2xl text-sm font-medium tracking-wide text-white/85 sm:text-base">
            Raíces firmes para hacer crecer tu negocio.
          </p>
          <h1 className="display-title max-w-3xl text-5xl text-white sm:text-6xl md:text-7xl">
            Tu operación,
            <br />
            sobre bases firmes.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">{heroIntro}</p>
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
        <div className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[420px] lg:justify-self-end">
          <HeroTree />
        </div>
      </div>
      <div aria-hidden="true" className="tread-band h-2 w-full" />
    </section>
  );
}
