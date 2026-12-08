import type { ReactNode } from 'react';
import type { Paginated } from '@/Types/app';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';

export type Option = { id: number; name: string };

export type Filters = { q: string; active: string | null; category_id?: string | null };

export type SimpleRecord = {
  id: number;
  name: string;
  description: string | null;
  active: boolean;
  image_url?: string | null;
  category_id?: number | null;
  category_name?: string;
  price?: string;
  duration_minutes?: number | null;
  featured?: boolean;
};

export type SimpleFields = {
  category?: boolean;
  image?: boolean;
  price?: boolean;
  duration?: boolean;
  featured?: boolean;
};

export type CrudRoutes = {
  index: (options?: RouteQueryOptions) => RouteDefinition<'get'>;
  store: (options?: RouteQueryOptions) => RouteDefinition<'post'>;
  update: (id: number, options?: RouteQueryOptions) => RouteDefinition<'put'>;
  toggle: (id: number, options?: RouteQueryOptions) => RouteDefinition<'patch'>;
};

export type SimpleCatalogProps = {
  title: string;
  description: string;
  singular: string;
  permission: string;
  records: Paginated<SimpleRecord>;
  filters: Filters;
  options?: { categories?: Option[] };
  fields?: SimpleFields;
  routes: CrudRoutes;
  extraActions?: (record: SimpleRecord) => ReactNode;
  tabs?: ReactNode;
};
