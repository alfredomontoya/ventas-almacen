<?php

namespace App\Http\Controllers\Concerns;

use App\Modules\Auth\Services\UserPreferenceService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

trait HandlesTableQuery
{
    protected function tablePerPage(Request $request): int
    {
        $requested = $request->input('per_page');

        return app(UserPreferenceService::class)->perPage(
            $request->user(),
            is_string($requested) || is_numeric($requested) ? (string) $requested : null
        );
    }

    /**
     * @param  array<int|string, string>  $sortable
     * @return array{0:string,1:string}
     */
    protected function tableSort(
        Request $request,
        array $sortable,
        string $defaultColumn = 'created_at',
        string $defaultDirection = 'desc'
    ): array {
        $defaultDirection = $defaultDirection === 'asc' ? 'asc' : 'desc';
        $sort = $request->input('sort');

        if (! is_string($sort) || $sort === '') {
            return [$defaultColumn, $defaultDirection];
        }

        $column = $sortable[$sort] ?? (in_array($sort, $sortable, true) ? $sort : null);

        if (! is_string($column) || $column === '') {
            return [$defaultColumn, $defaultDirection];
        }

        $direction = strtolower((string) $request->input('direction', 'asc')) === 'desc' ? 'desc' : 'asc';

        return [$column, $direction];
    }

    /**
     * @template TModel of \Illuminate\Database\Eloquent\Model
     *
     * @param  Builder<TModel>  $query
     * @param  array<int|string, string>  $sortable
     * @return Builder<TModel>
     */
    protected function applyTableSort(
        Builder $query,
        Request $request,
        array $sortable,
        string $defaultColumn = 'created_at',
        string $defaultDirection = 'desc'
    ): Builder {
        [$column, $direction] = $this->tableSort($request, $sortable, $defaultColumn, $defaultDirection);

        return $query->orderBy($column, $direction);
    }

    /**
     * @template TModel of \Illuminate\Database\Eloquent\Model
     *
     * @param  Builder<TModel>  $query
     * @return LengthAwarePaginator<int, TModel>
     */
    protected function paginateTable(Builder $query, Request $request): LengthAwarePaginator
    {
        return $query->paginate($this->tablePerPage($request))->withQueryString();
    }
}
