<?php

namespace Database\Factories\Modules\Sales\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Customers\Models\Customer;
use App\Modules\Sales\Models\Sale;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Sale>
 */
class SaleFactory extends Factory
{
    protected $model = Sale::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $total = fake()->randomFloat(2, 50, 1000);

        return [
            'number' => strtoupper(fake()->unique()->bothify('VEN-#####')),
            'customer_id' => Customer::factory(),
            'warehouse_id' => Warehouse::factory(),
            'user_id' => User::factory(),
            'sale_date' => fake()->date(),
            'payment_type' => 'cash',
            'subtotal' => $total,
            'discount' => 0,
            'total' => $total,
            'amount_tendered' => $total,
            'change_due' => 0,
            'status' => 'draft',
            'confirmed_at' => null,
            'notes' => null,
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
