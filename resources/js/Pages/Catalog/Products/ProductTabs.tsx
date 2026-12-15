import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import type { ProductSection } from './productSections';

type Props = {
  sections: readonly ProductSection[];
  activeId: string;
  errorCounts: Record<string, number>;
  panels: Record<string, ReactNode>;
  label: string;
  onChange: (id: string) => void;
};

const tabId = (sectionId: string) => `product-tab-${sectionId}`;

export function ProductTabs({ sections, activeId, errorCounts, panels, label, onChange }: Props) {
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const containerRef = useRef<HTMLDivElement>(null);
  const changeRef = useRef(onChange);

  useEffect(() => {
    changeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const syncFromFind = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const panel = target?.closest<HTMLElement>('[data-product-panel]');
      const sectionId = panel?.dataset.sectionId;

      if (sectionId && sections.some((section) => section.id === sectionId)) {
        changeRef.current(sectionId);
      }
    };

    container.addEventListener('beforematch', syncFromFind);

    return () => container.removeEventListener('beforematch', syncFromFind);
  }, [sections]);

  useEffect(() => {
    const tab = tabRefs.current.get(activeId);

    if (tab && typeof tab.scrollIntoView === 'function') {
      const options: ScrollIntoViewOptions & { container: 'nearest' } = {
        block: 'nearest',
        inline: 'nearest',
        container: 'nearest'
      };
      tab.scrollIntoView(options);
    }
  }, [activeId]);

  const focusTab = (index: number) => {
    const section = sections[index];
    const tab = section ? tabRefs.current.get(section.id) : undefined;
    tab?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = sections.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case 'ArrowLeft':
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    focusTab(nextIndex);
  };

  return (
    <div ref={containerRef}>
      <div role="tablist" aria-label={label} className="product-tablist">
        {sections.map((section, index) => {
          const selected = section.id === activeId;
          const errorCount = errorCounts[section.id] ?? 0;

          return (
            <button
              key={section.id}
              ref={(node) => {
                if (node) {
                  tabRefs.current.set(section.id, node);
                } else {
                  tabRefs.current.delete(section.id);
                }
              }}
              id={tabId(section.id)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`product-panel-${section.id}`}
              tabIndex={selected ? 0 : -1}
              className="product-tab"
              onClick={() => onChange(section.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span aria-hidden="true" className="text-xs font-semibold">
                {section.number}
              </span>
              <span className="whitespace-nowrap">{section.title}</span>
              {errorCount > 0 && (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--danger)] px-1.5 text-xs font-semibold text-[var(--danger-contrast)]">
                  <span aria-hidden="true">{errorCount}</span>
                  <span className="visually-hidden">
                    {errorCount} {errorCount === 1 ? 'error' : 'errores'}
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {sections.map((section) => (
        <div
          key={section.id}
          ref={(node) => {
            if (!node) {
              return;
            }

            if (section.id === activeId) {
              node.removeAttribute('hidden');
            } else {
              node.setAttribute('hidden', 'until-found');
            }
          }}
          id={`product-panel-${section.id}`}
          role="tabpanel"
          aria-labelledby={tabId(section.id)}
          data-product-panel=""
          data-section-id={section.id}
        >
          <div className="pt-4">{panels[section.id]}</div>
        </div>
      ))}
    </div>
  );
}
