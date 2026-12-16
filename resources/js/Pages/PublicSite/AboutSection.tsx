import type { PublicCompany } from './types';

const fallbackMission =
  'Ofrecer llantas y servicios automotrices de calidad, con asesoría honesta y precios justos para cada cliente.';

const fallbackVision =
  'Ser el taller de referencia en la ciudad, reconocido por su atención, su stock disponible y su compromiso con la seguridad.';

const aboutTajibo =
  'Como el tajibo, árbol típico de Santa Cruz que destaca por su resistencia y firmeza, Tajibo sostiene la operación de tu negocio de llantas: ventas, almacén, compras y créditos en una sola plataforma, con control y confianza en cada proceso.';

const aboutClose =
  'Tajibo toma su nombre del árbol cruceño, símbolo de fortaleza y arraigo. Así, este sistema centraliza la gestión comercial y de almacén para que tu negocio crezca sobre bases seguras.';

export function AboutSection({ company }: { company: PublicCompany }) {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Nosotros</p>
        <h2 className="display-title text-4xl sm:text-5xl">Sobre {company.name}</h2>
        <p className="mt-4 text-base text-[var(--muted)]">{aboutTajibo}</p>
        <p className="mt-3 text-base text-[var(--muted)]">{aboutClose}</p>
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
