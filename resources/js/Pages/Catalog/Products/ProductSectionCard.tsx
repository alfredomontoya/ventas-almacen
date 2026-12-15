import { ArrowDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/Components/ui/Card';
import type { ProductSection } from './productSections';

type Props = {
  section: ProductSection;
  next?: ProductSection;
  children: ReactNode;
};

export function ProductSectionCard({ section, next, children }: Props) {
  return (
    <Card id={section.id} labelledBy={`${section.id}-title`} tabIndex={-1} className="scroll-mt-24 lg:scroll-mt-40">
      <div className="mb-4 flex flex-wrap items-start gap-3 border-b border-[var(--border)] pb-3">
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-sm font-semibold text-[var(--primary)]"
        >
          {section.number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={`${section.id}-title`} className="text-base font-semibold">
              {section.title}
            </h2>
            <span className="rounded-full border border-[var(--border)] bg-[var(--panel-alt)] px-2 py-0.5 text-xs text-[var(--muted)]">
              {section.fields}
            </span>
          </div>
          <p className="text-sm text-[var(--muted)]">{section.description}</p>
        </div>
      </div>

      {children}

      {next && (
        <div className="mt-5 flex justify-end border-t border-[var(--border)] pt-3">
          <a
            href={`#${next.id}`}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-[var(--primary)] transition-colors hover:underline focus-visible:border-[var(--ring)] focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
          >
            Siguiente: {next.title}
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </Card>
  );
}
