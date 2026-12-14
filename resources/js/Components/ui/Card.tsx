import type { ReactNode } from 'react';

export function Card({ title, id, children }: { title?: string; id?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[var(--shadow-sm)]"
    >
      {title ? <h2 className="mb-4 text-base font-semibold tracking-tight text-[var(--text)]">{title}</h2> : null}
      {children}
    </section>
  );
}
