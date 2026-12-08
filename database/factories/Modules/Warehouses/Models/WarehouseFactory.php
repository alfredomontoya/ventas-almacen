<?php

namespace Database\Factories\Modules\Warehouses\Models;

use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Warehouse>
 */
class WarehouseFactory extends Factory
{
    protected $model = Warehouse::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'code' => strtoupper(fake()->unique()->bothify('ALM-###')),
            'name' => fake()->unique()->words(2, true),
            'address' => fake()->address(),
            'is_default' => false,
            'active' => true,
        ];
    }
}
