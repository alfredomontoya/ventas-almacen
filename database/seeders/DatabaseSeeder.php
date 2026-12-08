<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            RolePermissionSeeder::class,
            LocalAdminSeeder::class,
            WarehouseSeeder::class,
            CompanySettingsSeeder::class,
            CatalogSeeder::class,
        ]);
    }
}
