import { router, useForm } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';
import type { Option } from './types';

type Filters = { q: string; active: string | null; category_id?: string | null };
type FilterValues = { q: string; active: string; category_id: string };

type Props = {
  filters: Filters;
  indexRoute: (options?: RouteQueryOptions) => RouteDefinition<'get'>;
  categories?: Option[];
};

const SEARCH_DEBOUNCE_MS = 300;

export function CatalogFilters({ filters, indexRoute, categories }: Props) {
  const form = useForm<FilterValues>({
    q: filters.q ?? '',
    active: filters.active ?? '',
    category_id: filters.category_id ?? ''
  });
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasCategories = categories !== undefined && categories.length > 0;

  useEffect(() => {
    return () => {
      if (searchTimer.current) {
        clearTimeout(searchTimer.current);
      }
    };
  }, []);

  const visitFilters = (values: FilterValues) => {
    const mergeQuery: Record<string, string | number> = {
      q: values.q,
      active: values.active,
      page: 1
    };

    if (hasCategories) {
      mergeQuery.category_id = values.category_id;
    }

    router.visit(indexRoute({ mergeQuery }).url, {
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  const applyNow = (values: FilterValues) => {
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
      searchTimer.current = null;
    }
    visitFilters(values);
  };

  const changeSearch = (value: string) => {
    form.setData('q', value);

    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
    }

    searchTimer.current = setTimeout(() => {
      searchTimer.current = null;
      visitFilters({ ...form.data, q: value });
    }, SEARCH_DEBOUNCE_MS);
  };

  const changeSelect = (field: 'active' | 'category_id', value: string) => {
    form.setData(field, value);
    applyNow({ ...form.data, [field]: value });
  };

  return (
    <form
      role="search"
      aria-label="Filtros del catálogo"
      method="get"
      action={indexRoute().url}
      className={`mb-4 grid gap-3 ${hasCategories ? 'sm:grid-cols-[1fr_10rem_12rem_auto]' : 'sm:grid-cols-[1fr_10rem_auto]'}`}
      onSubmit={(event) => {
        event.preventDefault();
        applyNow(form.data);
      }}
    >
      <div>
        <Label htmlFor="catalog-search">Buscar</Label>
        <Input
          id="catalog-search"
          name="q"
          type="search"
          value={form.data.q}
          onChange={(event) => changeSearch(event.target.value)}
          placeholder="Nombre, código o descripción"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </div>
      <div>
        <Label htmlFor="catalog-active">Estado</Label>
        <Select
          id="catalog-active"
          name="active"
          value={form.data.active}
          onChange={(event) => changeSelect('active', event.target.value)}
        >
          <option value="">Todos</option>
          <option value="1">Activos</option>
          <option value="0">Inactivos</option>
        </Select>
      </div>
      {hasCategories && (
        <div>
          <Label htmlFor="catalog-category">Categoría</Label>
          <Select
            id="catalog-category"
            name="category_id"
            value={form.data.category_id}
            onChange={(event) => changeSelect('category_id', event.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
      )}
      <div className="flex items-end gap-2">
        <Button type="submit" variant="ghost">
          Filtrar
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            const cleared: FilterValues = { q: '', active: '', category_id: '' };
            form.setData(cleared);
            applyNow(cleared);
          }}
        >
          Limpiar
        </Button>
      </div>
    </form>
  );
}
