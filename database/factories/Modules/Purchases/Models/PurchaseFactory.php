<?php

namespace Database\Factories\Modules\Purchases\Models;

use App\Modules\Purchases\Models\Purchase;
use App\Modules\Suppliers\Models\Supplier;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Purchase>
 */
class PurchaseFactory extends Factory
{
    protected $model = Purchase::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subtotal = fake()->randomFloat(2, 100, 1000);

        return [
            'number' => strtoupper(fake()->unique()->bothify('CMP-#####')),
            'supplier_id' => Supplier::factory(),
            'warehouse_id' => Warehouse::factory(),
            'user_id' => null,
            'purchase_date' => fake()->date(),
            'invoice_number' => strtoupper(fake()->bothify('FAC-#####')),
            'notes' => null,
            'subtotal' => $subtotal,
            'discount' => 0,
            'total' => $subtotal,
            'status' => 'draft',
            'confirmed_at' => null,
        ];
    }

    public function confirmed(): static
    {
        return $this->state(fn (): array => [
            'status' => 'confirmed',
            'confirmed_at' => now(),
        ]);
    }
}
