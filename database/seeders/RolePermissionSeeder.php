<?php

namespace Database\Seeders;

use App\Modules\Auth\Models\Role;
use App\Modules\Auth\Services\PermissionCatalog;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();
        $this->createPermissions();

        foreach ($this->roles() as $name => $permissions) {
            $role = Role::query()->firstOrCreate(['name' => $name, 'guard_name' => 'web']);
            $role->syncPermissions($permissions);
        }
    }

    private function createPermissions(): void
    {
        foreach (PermissionCatalog::all() as $permission) {
            Permission::query()->firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }
    }

    /**
     * @return array<string, list<string>>
     */
    private function roles(): array
    {
        $base = [
            'dashboard.view',
            'profile.view',
            'profile.edit',
            'categories.view',
            'subcategories.view',
            'brands.view',
            'vehicle_types.view',
            'products.view',
            'combos.view',
            'services.view',
            'customers.view',
            'suppliers.view',
            'warehouses.view',
            'purchases.view',
            'inventory.view',
            'kardex.view',
            'sales.view',
            'credits.view',
        ];
        $sales = [
            ...$base,
            'customers.create',
            'customers.edit',
            'customers.toggle',
            'purchases.create',
            'purchases.edit',
            'sales.create',
            'credits.pay',
        ];
        $cashier = [...$base, 'sales.create', 'payments.confirm', 'credits.pay', 'credits.confirm'];
        $warehouse = [...$base, ...$this->warehousePermissions()];

        return [
            'Superadministrador' => PermissionCatalog::all(),
            'Administrador' => PermissionCatalog::all(),
            'Vendedor' => $sales,
            'Cajero' => $cashier,
            'Almacenero' => $warehouse,
            'Técnico' => $base,
        ];
    }

    /**
     * @return list<string>
     */
    private function warehousePermissions(): array
    {
        return [
            'suppliers.create',
            'suppliers.edit',
            'suppliers.toggle',
            'warehouses.create',
            'warehouses.edit',
            'warehouses.toggle',
            'purchases.create',
            'purchases.edit',
            'purchases.confirm',
            'inventory.adjust',
            'inventory.transfer',
        ];
    }
}
