import type { ProductSection } from './productSections';

type Props = {
  sections: readonly ProductSection[];
  label: string;
};

export function ProductSectionNav({ sections, label }: Props) {
  return (
    <nav
      aria-label={label}
      className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-3 shadow-[var(--shadow-sm)] lg:sticky lg:top-20 lg:z-20"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">{label}</p>
        <p className="text-xs text-[var(--muted)]">{sections.length} secciones</p>
      </div>
      <ol className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm text-[var(--text)] transition-colors hover:bg-[var(--hover)] focus-visible:border-[var(--ring)] focus-visible:outline-2 focus-visible:outline-[var(--ring)]"
            >
              <span className="text-xs font-semibold text-[var(--primary)]">{section.number}</span>
              <span className="whitespace-nowrap lg:whitespace-normal">{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
