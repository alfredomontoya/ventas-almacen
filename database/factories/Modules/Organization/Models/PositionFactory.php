<?php

namespace Database\Factories\Modules\Organization\Models;

use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Position>
 */
class PositionFactory extends Factory
{
    protected $model = Position::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'area_id' => Area::factory(),
            'name' => fake()->unique()->jobTitle(),
            'description' => fake()->sentence(),
            'active' => true,
        ];
    }
}
