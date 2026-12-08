import type { ReactNode } from 'react';

export type BadgeTone = 'ok' | 'warn' | 'danger' | 'muted';

const tones: Record<BadgeTone, string> = {
  ok: 'border-[var(--ok)] text-[var(--ok)]',
  warn: 'border-amber-500 text-amber-600',
  danger: 'border-[var(--danger)] text-[var(--danger)]',
  muted: 'border-[var(--border)] text-[var(--muted)]'
};

export function Badge({ tone = 'muted', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span className={`inline-flex rounded border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
  );
}
