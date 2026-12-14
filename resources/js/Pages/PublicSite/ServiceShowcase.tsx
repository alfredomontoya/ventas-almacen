import { Gauge, ShieldCheck, Sparkles, Timer, Wrench } from 'lucide-react';
import { money } from './format';
import type { PublicService } from './types';

const icons = [Wrench, Gauge, ShieldCheck, Sparkles, Timer];

function ServiceCard({ service, index }: { service: PublicService; index: number }) {
  const Icon = icons[index % icons.length];

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[var(--shadow-sm)] transition-shadow duration-150 hover:shadow-[var(--shadow)]">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold">{service.name}</h3>
      {service.description ? <p className="text-sm text-[var(--muted)]">{service.description}</p> : null}
      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-2">
        <span className="font-display text-xl font-bold text-[var(--primary)]">{money(service.price)}</span>
        {service.duration_minutes ? (
          <span className="text-xs font-medium text-[var(--muted)]">{service.duration_minutes} min</span>
        ) : null}
      </div>
    </li>
  );
}

export function ServiceShowcase({ services }: { services: PublicService[] }) {
  return (
    <section id="servicios" className="border-y border-[var(--border)] bg-[var(--panel-alt)]">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Taller</p>
          <h2 className="display-title text-4xl sm:text-5xl">Servicios</h2>
        </div>
        {services.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
            Estamos preparando nuestros servicios. Contáctanos para más información.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
