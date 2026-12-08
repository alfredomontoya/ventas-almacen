import type { ReactNode } from 'react';
import { Dialog } from './Dialog';

export type DetailField = {
  label: string;
  value: ReactNode;
};

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: DetailField[];
  children?: ReactNode;
};

function displayValue(value: ReactNode): ReactNode {
  if (value === null || value === undefined || value === '') {
    return <span className="text-[var(--muted)]">—</span>;
  }

  return value;
}

export function DetailDialog({ open, onClose, title, fields, children }: Props) {
  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label} className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{field.label}</dt>
            <dd className="mt-1 break-words text-sm">{displayValue(field.value)}</dd>
          </div>
        ))}
      </dl>
      {children}
    </Dialog>
  );
}
