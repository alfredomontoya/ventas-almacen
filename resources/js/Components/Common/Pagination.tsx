import { Link, router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import type { PageProps, Paginated } from '@/Types/app';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';

type IndexRoute = (options?: RouteQueryOptions) => RouteDefinition<'get'>;

type Props = {
  records: Paginated<unknown>;
  indexRoute: IndexRoute;
};

const FALLBACK_OPTIONS = [5, 10, 15, 20, 25, 50, 100];

function pageItems(current: number, last: number): Array<number | 'ellipsis'> {
  if (last <= 7) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  const items: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(last - 1, current + 1);

  if (start > 2) {
    items.push('ellipsis');
  }

  for (let page = start; page <= end; page++) {
    items.push(page);
  }

  if (end < last - 1) {
    items.push('ellipsis');
  }

  items.push(last);

  return items;
}

export function Pagination({ records, indexRoute }: Props) {
  const preferences = usePage<PageProps>().props.preferences;
  const options = preferences?.per_page_options ?? FALLBACK_OPTIONS;
  const selectId = useId();
  const current = records.current_page ?? 1;
  const last = records.last_page ?? 1;
  const total = records.total ?? 0;

  if (total === 0) {
    return null;
  }

  const href = (page: number): string => indexRoute({ mergeQuery: { page } }).url;
  const changePerPage = (value: number) => {
    router.get(
      indexRoute({ mergeQuery: { per_page: value, page: 1 } }).url,
      {},
      { preserveScroll: true, preserveState: true }
    );
  };
  const controlClass =
    'inline-flex min-h-9 items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-2 text-sm font-medium transition-colors duration-150';

  return (
    <nav
      aria-label="Paginación"
      className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
    >
      <p className="text-sm text-[var(--muted)]" aria-live="polite">
        Mostrando {records.from ?? 0}–{records.to ?? 0} de {total} registros · Página {current} de {last}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <ul className="flex flex-wrap items-center gap-1">
          <li>
            <PageControl href={current > 1 ? href(1) : null} label="Primera página" className={controlClass}>
              <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
            </PageControl>
          </li>
          <li>
            <PageControl href={current > 1 ? href(current - 1) : null} label="Página anterior" className={controlClass}>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </PageControl>
          </li>
          {pageItems(current, last).map((item, index) =>
            item === 'ellipsis' ? (
              <li key={`ellipsis-${index}`} className="px-1 text-sm text-[var(--muted)]" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={item}>
                <Link
                  href={href(item)}
                  preserveScroll
                  preserveState
                  aria-current={item === current ? 'page' : undefined}
                  aria-label={`Página ${item}`}
                  className={`${controlClass} ${
                    item === current
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-contrast)]'
                      : 'hover:bg-[var(--hover)]'
                  }`}
                >
                  {item}
                </Link>
              </li>
            )
          )}
          <li>
            <PageControl
              href={current < last ? href(current + 1) : null}
              label="Página siguiente"
              className={controlClass}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </PageControl>
          </li>
          <li>
            <PageControl href={current < last ? href(last) : null} label="Última página" className={controlClass}>
              <ChevronsRight className="h-4 w-4" aria-hidden="true" />
            </PageControl>
          </li>
        </ul>
        <div className="flex items-center gap-2 text-sm">
          <label htmlFor={selectId} className="text-[var(--muted)]">
            Filas por página
          </label>
          <select
            id={selectId}
            value={records.per_page}
            onChange={(event) => changePerPage(Number(event.target.value))}
            className="min-h-9 rounded-lg border border-[var(--input-border)] bg-[var(--panel-alt)] px-2 text-sm"
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  );
}

function PageControl({
  href,
  label,
  className,
  children
}: {
  href: string | null;
  label: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span aria-disabled="true" aria-label={label} className={`${className} cursor-not-allowed opacity-40`}>
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      preserveScroll
      preserveState
      aria-label={label}
      className={`${className} hover:bg-[var(--hover)]`}
    >
      {children}
    </Link>
  );
}
