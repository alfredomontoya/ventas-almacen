import { Link } from '@inertiajs/react';
import { clsx } from 'clsx';
import { Check, Eye, Pencil, Power, PowerOff, Trash2, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { RouteDefinition } from '@/wayfinder';

type RowActionProps = {
  label: string;
  icon: LucideIcon;
  subject: string;
  href?: RouteDefinition<'get'>;
  onClick?: () => void;
  tone?: 'default' | 'danger';
};

export function RowActions({ children }: { children: ReactNode }) {
  return <span className="flex flex-wrap items-center gap-1">{children}</span>;
}

export function RowAction({ label, icon: Icon, subject, href, onClick, tone = 'default' }: RowActionProps) {
  const className = clsx(
    'inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-2 text-xs font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--hover)]',
    tone === 'danger' && 'text-[var(--danger)] hover:border-[var(--danger)]'
  );
  const content = (
    <>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden lg:inline">{label}</span>
    </>
  );
  const ariaLabel = `${label}: ${subject}`;

  if (href) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel} prefetch="hover">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
}

export function ViewAction({
  subject,
  href,
  onClick
}: {
  subject: string;
  href?: RouteDefinition<'get'>;
  onClick?: () => void;
}) {
  return <RowAction label="Ver" icon={Eye} subject={subject} href={href} onClick={onClick} />;
}

export function EditAction({ subject, onClick }: { subject: string; onClick: () => void }) {
  return <RowAction label="Editar" icon={Pencil} subject={subject} onClick={onClick} />;
}

export function ToggleAction({ subject, active, onClick }: { subject: string; active: boolean; onClick: () => void }) {
  return active ? (
    <RowAction label="Desactivar" icon={PowerOff} subject={subject} onClick={onClick} />
  ) : (
    <RowAction label="Activar" icon={Power} subject={subject} onClick={onClick} />
  );
}

export function DeleteAction({ subject, onClick }: { subject: string; onClick: () => void }) {
  return <RowAction label="Eliminar" icon={Trash2} subject={subject} onClick={onClick} tone="danger" />;
}

export function ConfirmAction({ subject, onClick }: { subject: string; onClick: () => void }) {
  return <RowAction label="Confirmar" icon={Check} subject={subject} onClick={onClick} />;
}
