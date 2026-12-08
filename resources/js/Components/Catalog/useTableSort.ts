import { router, usePage } from '@inertiajs/react';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';

type IndexRoute = (options?: RouteQueryOptions) => RouteDefinition<'get'>;

export function useTableSort(indexRoute?: IndexRoute) {
  const { url } = usePage();
  const queryIndex = url.indexOf('?');
  const params = new URLSearchParams(queryIndex >= 0 ? url.slice(queryIndex + 1) : '');
  const sort = params.get('sort');
  const direction = params.get('direction') === 'desc' ? 'desc' : 'asc';

  const onSort = (key: string) => {
    if (!indexRoute) {
      return;
    }

    const nextDirection = sort === key && direction === 'asc' ? 'desc' : 'asc';

    router.get(
      indexRoute({ mergeQuery: { sort: key, direction: nextDirection, page: 1 } }).url,
      {},
      { preserveScroll: true, preserveState: true }
    );
  };

  return { sort, direction, onSort, enabled: Boolean(indexRoute) } as const;
}
