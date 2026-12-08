<?php

namespace Database\Factories\Modules\Catalog\Models;

use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Subcategory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $purchasePrice = fake()->randomFloat(2, 100, 900);

        return [
            'code' => strtoupper(fake()->unique()->bothify('PRD-#####')),
            'sku' => strtoupper(fake()->unique()->bothify('SKU-#####')),
            'barcode' => null,
            'name' => fake()->unique()->words(3, true),
            'description' => fake()->sentence(),
            'category_id' => Category::factory(),
            'subcategory_id' => Subcategory::factory(),
            'brand_id' => Brand::factory(),
            'model' => fake()->word(),
            'measure' => '205/55 R16',
            'type' => 'llanta',
            'unit' => 'unidad',
            'purchase_price' => $purchasePrice,
            'sale_price' => round($purchasePrice * 1.35, 2),
            'minimum_stock' => 4,
            'width' => 205,
            'profile' => 55,
            'rim_diameter' => 16,
            'load_index' => '91',
            'speed_index' => 'V',
            'construction_type' => 'radial',
            'terrain_type' => 'asfalto',
            'dot_info' => null,
            'active' => true,
            'featured' => false,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => ['active' => false]);
    }

    public function featured(): static
    {
        return $this->state(fn (): array => ['featured' => true]);
    }
}
