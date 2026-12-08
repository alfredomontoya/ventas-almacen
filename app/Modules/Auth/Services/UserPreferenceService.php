<?php

namespace App\Modules\Auth\Services;

use App\Modules\Auth\Models\User;

class UserPreferenceService
{
    public const DEFAULT_PER_PAGE = 10;

    public const MIN_PER_PAGE = 1;

    public const MAX_PER_PAGE = 200;

    /** @var list<int> */
    public const PER_PAGE_OPTIONS = [5, 10, 15, 20, 25, 50, 100];

    public const DEFAULT_TABLE_DENSITY = 'comfortable';

    /** @var list<string> */
    public const TABLE_DENSITIES = ['comfortable', 'compact'];

    public const DEFAULT_HOME_ROUTE = 'dashboard';

    /**
     * Página de inicio permitida => permiso requerido.
     *
     * @var array<string, string>
     */
    public const HOME_ROUTES = [
        'dashboard' => 'dashboard.view',
        'sales.pos' => 'sales.create',
        'sales.index' => 'sales.view',
        'purchases.index' => 'purchases.view',
        'inventory.index' => 'inventory.view',
        'products.index' => 'products.view',
        'credits.index' => 'credits.view',
    ];

    /**
     * @var array<string, string>
     */
    public const HOME_LABELS = [
        'dashboard' => 'Panel principal',
        'sales.pos' => 'Nueva venta',
        'sales.index' => 'Ventas',
        'purchases.index' => 'Compras',
        'inventory.index' => 'Inventario',
        'products.index' => 'Productos',
        'credits.index' => 'Créditos',
    ];

    /**
     * Módulos cuyos filtros se pueden recordar entre visitas.
     *
     * @var list<string>
     */
    public const FILTER_MODULES = [
        'brands',
        'categories',
        'combos',
        'customers',
        'products',
        'services',
        'subcategories',
        'suppliers',
        'vehicle-types',
        'warehouses',
    ];

    /**
     * @return array{
     *     per_page:int,
     *     per_page_options:list<int>,
     *     table_density:string,
     *     default_warehouse_id:int|null,
     *     home_route:string,
     *     remember_filters:bool,
     *     filters:array<string, array{q:string, active:string|null, category_id:string|null}>
     * }
     */
    public function defaults(): array
    {
        return [
            'per_page' => self::DEFAULT_PER_PAGE,
            'per_page_options' => self::PER_PAGE_OPTIONS,
            'table_density' => self::DEFAULT_TABLE_DENSITY,
            'default_warehouse_id' => null,
            'home_route' => self::DEFAULT_HOME_ROUTE,
            'remember_filters' => false,
            'filters' => [],
        ];
    }

    /**
     * @return array{
     *     per_page:int,
     *     per_page_options:list<int>,
     *     table_density:string,
     *     default_warehouse_id:int|null,
     *     home_route:string,
     *     remember_filters:bool,
     *     filters:array<string, array{q:string, active:string|null, category_id:string|null}>
     * }
     */
    public function forUser(?User $user): array
    {
        $stored = $user?->preferences;

        if (! is_array($stored)) {
            return $this->defaults();
        }

        return $this->normalize($stored);
    }

    public function perPage(?User $user, ?string $requested = null): int
    {
        $preferences = $this->forUser($user);
        $value = $requested !== null && $requested !== '' ? (int) $requested : $preferences['per_page'];

        return in_array($value, $preferences['per_page_options'], true)
            ? $value
            : $preferences['per_page'];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(User $user, array $data): void
    {
        $current = $this->forUser($user);
        $user->forceFill(['preferences' => $this->normalize([...$current, ...$data])])->save();
    }

    public function reset(User $user): void
    {
        $user->forceFill(['preferences' => null])->save();
    }

    /**
     * @param  array<string, mixed>  $filters
     */
    public function rememberFilters(User $user, string $module, array $filters): void
    {
        if (! in_array($module, self::FILTER_MODULES, true)) {
            return;
        }

        $current = $this->forUser($user);
        $normalized = $this->normalizeFilters([$module => $filters]);
        $next = $current['filters'];

        if ($normalized === []) {
            unset($next[$module]);
        } else {
            $next[$module] = $normalized[$module];
        }

        if ($next === $current['filters']) {
            return;
        }

        $current['filters'] = $next;
        $user->forceFill(['preferences' => $current])->save();
    }

    /**
     * @return array{q:string, active:string|null, category_id:string|null}|array{}
     */
    public function filtersFor(User $user, string $module): array
    {
        return $this->forUser($user)['filters'][$module] ?? [];
    }

    /**
     * Resuelve la página de inicio respetando los permisos del usuario.
     */
    public function homeRoute(?User $user): string
    {
        $preferred = $this->forUser($user)['home_route'];

        if ($this->canAccessRoute($user, $preferred)) {
            return $preferred;
        }

        foreach (array_keys(self::HOME_ROUTES) as $route) {
            if ($this->canAccessRoute($user, $route)) {
                return $route;
            }
        }

        return self::DEFAULT_HOME_ROUTE;
    }

    /**
     * @return list<array{value:string, label:string}>
     */
    public function homeOptions(?User $user): array
    {
        $options = [];

        foreach (self::HOME_ROUTES as $route => $permission) {
            if ($user !== null && $user->can($permission)) {
                $options[] = [
                    'value' => $route,
                    'label' => self::HOME_LABELS[$route],
                ];
            }
        }

        return $options;
    }

    private function canAccessRoute(?User $user, string $route): bool
    {
        $permission = self::HOME_ROUTES[$route] ?? null;

        return $user !== null
            && $permission !== null
            && $user->can($permission);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array{
     *     per_page:int,
     *     per_page_options:list<int>,
     *     table_density:string,
     *     default_warehouse_id:int|null,
     *     home_route:string,
     *     remember_filters:bool,
     *     filters:array<string, array{q:string, active:string|null, category_id:string|null}>
     * }
     */
    private function normalize(array $data): array
    {
        $options = $this->normalizeOptions($data['per_page_options'] ?? null);
        $perPage = (int) ($data['per_page'] ?? self::DEFAULT_PER_PAGE);

        if (! in_array($perPage, $options, true)) {
            $perPage = in_array(self::DEFAULT_PER_PAGE, $options, true)
                ? self::DEFAULT_PER_PAGE
                : $options[0];
        }

        $density = $data['table_density'] ?? null;
        $density = is_string($density) && in_array($density, self::TABLE_DENSITIES, true)
            ? $density
            : self::DEFAULT_TABLE_DENSITY;

        $warehouseId = $data['default_warehouse_id'] ?? null;
        $warehouseId = is_numeric($warehouseId) && (int) $warehouseId > 0
            ? (int) $warehouseId
            : null;

        $homeRoute = $data['home_route'] ?? null;
        $homeRoute = is_string($homeRoute) && array_key_exists($homeRoute, self::HOME_ROUTES)
            ? $homeRoute
            : self::DEFAULT_HOME_ROUTE;

        return [
            'per_page' => $perPage,
            'per_page_options' => $options,
            'table_density' => $density,
            'default_warehouse_id' => $warehouseId,
            'home_route' => $homeRoute,
            'remember_filters' => filter_var($data['remember_filters'] ?? false, FILTER_VALIDATE_BOOLEAN),
            'filters' => $this->normalizeFilters($data['filters'] ?? null),
        ];
    }

    /**
     * @return array<string, array{q:string, active:string|null, category_id:string|null}>
     */
    private function normalizeFilters(mixed $value): array
    {
        if (! is_array($value)) {
            return [];
        }

        $filters = [];

        foreach ($value as $module => $moduleFilters) {
            if (! is_string($module) || ! is_array($moduleFilters)) {
                continue;
            }

            if (! in_array($module, self::FILTER_MODULES, true)) {
                continue;
            }

            $search = trim((string) ($moduleFilters['q'] ?? ''));
            $active = $moduleFilters['active'] ?? null;
            $active = in_array($active, ['1', '0'], true) ? $active : null;
            $categoryId = $moduleFilters['category_id'] ?? null;
            $categoryId = is_numeric($categoryId) && (int) $categoryId > 0
                ? (string) (int) $categoryId
                : null;

            if ($search === '' && $active === null && $categoryId === null) {
                continue;
            }

            $filters[$module] = [
                'q' => mb_substr($search, 0, 120),
                'active' => $active,
                'category_id' => $categoryId,
            ];
        }

        return $filters;
    }

    /**
     * @return list<int>
     */
    private function normalizeOptions(mixed $value): array
    {
        if (! is_array($value)) {
            return self::PER_PAGE_OPTIONS;
        }

        $options = [];

        foreach ($value as $option) {
            if (! is_numeric($option)) {
                continue;
            }

            $option = (int) $option;

            if ($option < self::MIN_PER_PAGE || $option > self::MAX_PER_PAGE) {
                continue;
            }

            $options[] = $option;
        }

        $options = array_values(array_unique($options));
        sort($options);

        return count($options) >= 2 ? $options : self::PER_PAGE_OPTIONS;
    }
}
