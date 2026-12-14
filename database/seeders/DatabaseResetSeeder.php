<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DatabaseResetSeeder extends Seeder
{
    /**
     * Tablas operativas que deben reiniciarse.
     */
    private array $tablesToReset = [
        // Organización
        'positions',
        'areas',

        // Catálogos
        'brands',
        'categories',
        'subcategories',
        'vehicle_types',
        'product_vehicle_type',

        // Productos
        'product_images',
        'products',

        // Clientes y proveedores
        'customers',
        'suppliers',

        // Compras
        'purchase_details',
        'purchases',

        // Inventario
        'inventory_movements',
        'inventory',

        // Combos
        'combo_items',
        'combos',

        // Ventas
        'sale_details',
        'sales',

        // Servicios
        'services',

        // Pagos
        'payments',

        // Créditos
        'credit_payments',
        'credit_installments',
        'credits',
    ];

    public function run(): void
    {
        $this->command->info('====================================');
        $this->command->info('LIMPIANDO DATOS OPERATIVOS');
        $this->command->info('====================================');

        Schema::disableForeignKeyConstraints();

        try {
            foreach ($this->tablesToReset as $table) {
                if (! Schema::hasTable($table)) {
                    $this->command->warn("Tabla no encontrada: {$table}");
                    continue;
                }

                DB::table($table)->truncate();

                $this->command->line("Tabla limpiada: {$table}");
            }
        } finally {
            Schema::enableForeignKeyConstraints();
        }

        $this->command->info('====================================');
        $this->command->info('LIMPIEZA COMPLETADA');
        $this->command->info('====================================');
    }
}
