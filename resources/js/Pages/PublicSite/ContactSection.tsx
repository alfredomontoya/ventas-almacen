import { Camera, Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { whatsappUrl } from './format';
import type { PublicCompany } from './types';

const socialMeta = [
  { key: 'facebook', label: 'Facebook', icon: Share2 },
  { key: 'instagram', label: 'Instagram', icon: Camera },
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle }
];

function ContactLinks({ company }: { company: PublicCompany }) {
  return (
    <ul className="space-y-3 text-sm">
      {company.address ? (
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <span>{company.address}</span>
        </li>
      ) : null}
      {company.phone ? (
        <li className="flex items-start gap-2">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:underline">
            {company.phone}
          </a>
        </li>
      ) : null}
      {company.email ? (
        <li className="flex items-start gap-2">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <a href={`mailto:${company.email}`} className="hover:underline">
            {company.email}
          </a>
        </li>
      ) : null}
      {company.website ? (
        <li className="flex items-start gap-2">
          <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {company.website}
          </a>
        </li>
      ) : null}
    </ul>
  );
}

export function ContactSection({ company }: { company: PublicCompany }) {
  const socials = socialMeta.flatMap(({ key, label, icon }) => {
    const url = company.social_links?.[key];

    return url ? [{ key, label, icon, url }] : [];
  });

  return (
    <section id="contacto" className="border-t border-[var(--border)] bg-[var(--panel)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Contacto</p>
          <h2 className="display-title mb-6 text-4xl sm:text-5xl">Visítanos</h2>
          <ContactLinks company={company} />
          {company.phone ? (
            <a
              href={whatsappUrl(company.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-contrast)] transition-colors hover:bg-[var(--primary-hover)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Escribir por WhatsApp
            </a>
          ) : null}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-alt)] p-6 shadow-[var(--shadow-sm)]">
          <h3 className="font-display mb-3 text-2xl font-bold uppercase">Atención</h3>
          <p className="text-sm text-[var(--muted)]">
            Escríbenos o visítanos para conocer disponibilidad, promociones y tiempos de instalación. Nuestro equipo te
            ayuda a elegir la mejor opción para tu vehículo.
          </p>
          {socials.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ key, label, icon: Icon, url }) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--hover)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" /> {label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
