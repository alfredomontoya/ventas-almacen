import type { ReactNode } from 'react';

export type BadgeTone = 'ok' | 'warn' | 'danger' | 'muted';

const tones: Record<BadgeTone, string> = {
  ok: 'border-[var(--ok)]/30 bg-[var(--ok)]/12 text-[var(--ok)]',
  warn: 'border-[var(--warning)]/30 bg-[var(--warning)]/12 text-[var(--warning)]',
  danger: 'border-[var(--danger)]/30 bg-[var(--danger)]/12 text-[var(--danger)]',
  muted: 'border-[var(--border)] bg-[var(--panel-alt)] text-[var(--muted)]'
};

export function Badge({ tone = 'muted', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
