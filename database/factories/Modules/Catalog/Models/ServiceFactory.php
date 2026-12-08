<?php

namespace Database\Factories\Modules\Catalog\Models;

use App\Modules\Catalog\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    protected $model = Service::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->words(2, true),
            'description' => fake()->sentence(),
            'price' => fake()->randomFloat(2, 30, 300),
            'duration_minutes' => fake()->randomElement([30, 45, 60, 90]),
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
