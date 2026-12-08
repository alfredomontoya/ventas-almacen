<?php

namespace Database\Factories\Modules\Catalog\Models;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use App\Modules\Catalog\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ComboItem>
 */
class ComboItemFactory extends Factory
{
    protected $model = ComboItem::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'combo_id' => Combo::factory(),
            'product_id' => Product::factory(),
            'quantity' => fake()->numberBetween(1, 4),
        ];
    }
}
