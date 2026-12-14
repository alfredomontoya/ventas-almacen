import type { PublicCompany } from './types';

const fallbackMission =
  'Ofrecer llantas y servicios automotrices de calidad, con asesoría honesta y precios justos para cada cliente.';

const fallbackVision =
  'Ser el taller de referencia en la ciudad, reconocido por su atención, su stock disponible y su compromiso con la seguridad.';

export function AboutSection({ company }: { company: PublicCompany }) {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Nosotros</p>
        <h2 className="display-title text-4xl sm:text-5xl">Nuestra empresa</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow-sm)]">
          <h3 className="mb-3 font-display text-2xl font-bold uppercase">Misión</h3>
          <p className="text-[var(--muted)]">{company.mission ?? fallbackMission}</p>
        </article>
        <article className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow-sm)]">
          <h3 className="mb-3 font-display text-2xl font-bold uppercase">Visión</h3>
          <p className="text-[var(--muted)]">{company.vision ?? fallbackVision}</p>
        </article>
      </div>
    </section>
  );
}
