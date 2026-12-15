import type { ReactNode } from 'react';

type Props = {
  title?: string;
  id?: string;
  labelledBy?: string;
  tabIndex?: number;
  className?: string;
  children: ReactNode;
};

export function Card({ title, id, labelledBy, tabIndex, className = '', children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={tabIndex}
      className={`scroll-mt-20 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[var(--shadow-sm)] ${className}`}
    >
      {title ? <h2 className="mb-4 text-base font-semibold tracking-tight text-[var(--text)]">{title}</h2> : null}
      {children}
    </section>
  );
}
