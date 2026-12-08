import type { CSSProperties, ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';
import { useTableSort } from './useTableSort';

export type CatalogColumn<T> = {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
  sortKey?: string;
};

type Props<T> = {
  caption: string;
  columns: CatalogColumn<T>[];
  rows: T[];
  rowHeader: (row: T) => ReactNode;
  rowHeaderLabel?: string;
  rowHeaderSortKey?: string;
  rowKey: (row: T) => number;
  actions?: (row: T) => ReactNode;
  indexRoute?: (options?: RouteQueryOptions) => RouteDefinition<'get'>;
};

export function CatalogTable<T>({
  caption,
  columns,
  rows,
  rowHeader,
  rowHeaderLabel = 'Registro',
  rowHeaderSortKey,
  rowKey,
  actions,
  indexRoute
}: Props<T>) {
  const allColumns: CatalogColumn<T>[] = actions
    ? [...columns, { key: 'actions', label: 'Acciones', render: actions }]
    : columns;
  const labels = Object.fromEntries(
    allColumns.map((column, index) => [`--label-${index + 2}`, column.label])
  ) as CSSProperties;
  const { sort, direction, onSort, enabled } = useTableSort(indexRoute);
  const activeLabel = sort ? allColumns.find((column) => column.sortKey === sort)?.label : undefined;

  const sortProps = (sortKey?: string) => {
    if (!enabled || sortKey === undefined) {
      return undefined;
    }

    return {
      sortable: true,
      active: sort === sortKey,
      direction,
      onSort: () => onSort(sortKey)
    };
  };

  const header = sortProps(rowHeaderSortKey);

  return (
    <div className="catalog-table-wrapper" role="region" aria-label={caption} tabIndex={0}>
      <table className="catalog-table" style={labels}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" aria-sort={sortProps(rowHeaderSortKey)?.active ? ariaSort(direction) : undefined}>
              <SortButton label={rowHeaderLabel} {...header} />
            </th>
            {allColumns.map((column) => {
              const props = sortProps(column.sortKey);

              return (
                <th key={column.key} scope="col" aria-sort={props?.active ? ariaSort(direction) : undefined}>
                  <SortButton label={column.label} {...props} />
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              <th scope="row">{rowHeader(row)}</th>
              {allColumns.map((column) => (
                <td key={column.key} className={column.key === 'actions' ? 'catalog-actions-cell' : undefined}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="visually-hidden" role="status">
        {activeLabel
          ? `Ordenado por ${activeLabel} de forma ${direction === 'asc' ? 'ascendente' : 'descendente'}.`
          : ''}
      </p>
      {rows.length === 0 && <p className="p-4 text-sm text-[var(--muted)]">No hay registros para mostrar.</p>}
    </div>
  );
}

function ariaSort(direction: 'asc' | 'desc'): 'ascending' | 'descending' {
  return direction === 'asc' ? 'ascending' : 'descending';
}

function SortButton({
  label,
  sortable,
  active,
  direction,
  onSort
}: {
  label: string;
  sortable?: boolean;
  active?: boolean;
  direction?: 'asc' | 'desc';
  onSort?: () => void;
}) {
  if (!sortable) {
    return <>{label}</>;
  }

  const Icon = active ? (direction === 'desc' ? ArrowDown : ArrowUp) : ArrowUpDown;

  return (
    <button
      type="button"
      onClick={onSort}
      aria-description="Ordenable"
      className="inline-flex items-center gap-1 text-left font-semibold hover:text-[var(--primary)]"
    >
      {label}
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </button>
  );
}
