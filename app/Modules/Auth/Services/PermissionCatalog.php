<?php

namespace App\Modules\Auth\Services;

class PermissionCatalog
{
    /**
     * @return array<string, list<string>>
     */
    public static function modules(): array
    {
        return [
            'users' => ['view', 'create', 'edit', 'toggle'],
            'roles' => ['view', 'create', 'edit', 'delete'],
            'employees' => ['view', 'create', 'edit', 'toggle'],
            'areas' => ['view', 'create', 'edit', 'toggle'],
            'positions' => ['view', 'create', 'edit', 'toggle'],
            'categories' => ['view', 'create', 'edit', 'toggle'],
            'subcategories' => ['view', 'create', 'edit', 'toggle'],
            'brands' => ['view', 'create', 'edit', 'toggle'],
            'vehicle_types' => ['view', 'create', 'edit', 'toggle'],
            'products' => ['view', 'create', 'edit', 'toggle'],
            'combos' => ['view', 'create', 'edit', 'toggle'],
            'services' => ['view', 'create', 'edit', 'toggle'],
            'customers' => ['view', 'create', 'edit', 'toggle'],
            'suppliers' => ['view', 'create', 'edit', 'toggle'],
            'warehouses' => ['view', 'create', 'edit', 'toggle'],
            'purchases' => ['view', 'create', 'edit', 'confirm'],
            'inventory' => ['view', 'adjust', 'transfer'],
            'kardex' => ['view'],
            'sales' => ['view', 'create', 'cancel'],
            'payments' => ['confirm', 'reverse'],
            'credits' => ['view', 'pay', 'confirm', 'reverse', 'report'],
            'settings' => ['view', 'edit'],
            'dashboard' => ['view'],
            'profile' => ['view', 'edit'],
        ];
    }

    /**
     * @return list<string>
     */
    public static function all(): array
    {
        $permissions = [];

        foreach (self::modules() as $module => $actions) {
            foreach ($actions as $action) {
                $permissions[] = "{$module}.{$action}";
            }
        }

        return $permissions;
    }
}
