import { Link, usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import { ThemeToggle } from '@/Components/Common/ThemeToggle';
import { applyTheme } from '@/Lib/theme';
import { login } from '@/routes';
import type { PageProps } from '@/Types/app';

type Props = {
  companyName: string;
  logoUrl: string | null;
  children: ReactNode;
};

const sections = [
  { href: '#productos', label: 'Productos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' }
];

function Brand({ companyName, logoUrl }: { companyName: string; logoUrl: string | null }) {
  return (
    <a href="#inicio" aria-label={companyName} className="flex items-center gap-2">
      {logoUrl ? (
        <img src={logoUrl} alt="" className="h-9 w-auto" width={36} height={36} />
      ) : (
        <span aria-hidden="true" className="tread-band h-8 w-2 rounded-sm" />
      )}
      <span className="font-display hidden text-xl font-extrabold tracking-tight uppercase sm:inline">
        {companyName}
      </span>
    </a>
  );
}

function SectionLinks({ className }: { className: string }) {
  return (
    <nav aria-label="Secciones del sitio" className={className}>
      {sections.map(({ href, label }) => (
        <a key={href} href={href} className="rounded px-2 py-1 text-sm font-medium hover:bg-[var(--hover)]">
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function PublicLayout({ companyName, logoUrl, children }: Props) {
  const savedTheme = usePage<PageProps>().props.auth.user?.theme;

  useEffect(() => {
    if (savedTheme) applyTheme(savedTheme);
  }, [savedTheme]);

  return (
    <div className="min-h-screen">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[var(--primary)] focus:px-3 focus:py-2 focus:text-[var(--primary-contrast)]"
      >
        Saltar al contenido
      </a>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--panel)]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between gap-3 py-3">
            <Brand companyName={companyName} logoUrl={logoUrl} />
            <div className="flex items-center gap-2">
              <SectionLinks className="hidden items-center gap-1 lg:flex" />
              <ThemeToggle persist={false} variant="switch" />
              <Link
                href={login()}
                className="rounded-md bg-[var(--primary)] px-3 py-2 text-sm font-semibold text-[var(--primary-contrast)] transition-opacity hover:opacity-90"
              >
                <span className="hidden sm:inline">Acceder al sistema</span>
                <span className="sm:hidden">Acceder</span>
              </Link>
            </div>
          </div>
          <SectionLinks className="flex items-center gap-1 overflow-x-auto pb-2 lg:hidden" />
        </div>
      </header>
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <footer className="border-t border-[var(--border)] bg-[var(--panel)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyName}. Todos los derechos reservados.
          </p>
          <a href="#inicio" className="font-medium text-[var(--text)] hover:underline">
            Volver arriba
          </a>
        </div>
      </footer>
    </div>
  );
}
