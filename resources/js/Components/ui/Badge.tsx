import type { ReactNode } from 'react';

export function Badge({
  children,
  tone = 'neutral'
}: {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'danger' | 'warning' | 'info' | 'primary';
}) {
  const tones = {
    neutral: 'bg-[var(--panel-alt)] text-[var(--muted)] border-[var(--border)]',
    success: 'bg-[var(--ok)]/12 text-[var(--ok)] border-[var(--ok)]/30',
    danger: 'bg-[var(--danger)]/12 text-[var(--danger)] border-[var(--danger)]/30',
    warning: 'bg-[var(--warning)]/12 text-[var(--warning)] border-[var(--warning)]/30',
    info: 'bg-[var(--info)]/12 text-[var(--info)] border-[var(--info)]/30',
    primary: 'bg-[var(--primary)]/12 text-[var(--primary)] border-[var(--primary)]/30'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
