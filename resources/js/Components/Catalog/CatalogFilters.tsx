import { router, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';
import type { Option } from './types';

type Filters = { q: string; active: string | null; category_id?: string | null };

type Props = {
  filters: Filters;
  indexRoute: (options?: RouteQueryOptions) => RouteDefinition<'get'>;
  categories?: Option[];
};

export function CatalogFilters({ filters, indexRoute, categories }: Props) {
  const form = useForm({
    q: filters.q ?? '',
    active: filters.active ?? '',
    category_id: filters.category_id ?? ''
  });
  const hasCategories = categories !== undefined && categories.length > 0;

  const visitFilters = (values: { q: string; active: string; category_id: string }) => {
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

  return (
    <form
      role="search"
      aria-label="Filtros del catálogo"
      className={`mb-4 grid gap-3 ${hasCategories ? 'sm:grid-cols-[1fr_10rem_12rem_auto]' : 'sm:grid-cols-[1fr_10rem_auto]'}`}
      onSubmit={(event) => {
        event.preventDefault();
        visitFilters(form.data);
      }}
    >
      <div>
        <Label htmlFor="catalog-search">Buscar</Label>
        <Input
          id="catalog-search"
          name="q"
          value={form.data.q}
          onChange={(event) => form.setData('q', event.target.value)}
          placeholder="Nombre, código o descripción"
        />
      </div>
      <div>
        <Label htmlFor="catalog-active">Estado</Label>
        <Select
          id="catalog-active"
          name="active"
          value={form.data.active}
          onChange={(event) => form.setData('active', event.target.value)}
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
            onChange={(event) => form.setData('category_id', event.target.value)}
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
            form.setData({ q: '', active: '', category_id: '' });
            visitFilters({ q: '', active: '', category_id: '' });
          }}
        >
          Limpiar
        </Button>
      </div>
    </form>
  );
}
