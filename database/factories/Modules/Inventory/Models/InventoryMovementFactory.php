<?php

namespace Database\Factories\Modules\Inventory\Models;

use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<InventoryMovement>
 */
class InventoryMovementFactory extends Factory
{
    protected $model = InventoryMovement::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $quantity = fake()->numberBetween(1, 10);

        return [
            'product_id' => Product::factory(),
            'warehouse_id' => Warehouse::factory(),
            'user_id' => null,
            'type' => 'purchase_in',
            'quantity' => $quantity,
            'balance_after' => $quantity,
            'unit_cost' => fake()->randomFloat(2, 50, 500),
            'notes' => null,
            'happened_at' => now(),
            'reference_type' => null,
            'reference_id' => null,
        ];
    }
}
