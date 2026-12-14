<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Ejecutar los seeders
        $this->call([
            DatabaseResetSeeder::class,
            RolePermissionSeeder::class,
            LocalAdminSeeder::class,
            OrganizationSeeder::class,
            WarehouseSeeder::class,
            EmployeeSeeder::class,
            CompanySettingsSeeder::class,
            CatalogSeeder::class,
            CustomerSeeder::class,
            SupplierSeeder::class,

        ]);
    }
}
