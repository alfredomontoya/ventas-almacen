<?php

namespace Database\Seeders;

use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Seeder;

class WarehouseSeeder extends Seeder
{
    public function run(): void
    {
        Warehouse::query()->firstOrCreate(
            ['code' => 'ALM-PRINCIPAL'],
            [
                'name' => 'Almacén Principal',
                'address' => 'Casa matriz',
                'is_default' => true,
                'active' => true,
            ]
        );

        Warehouse::factory()->count(10)->create();
    }
}
