<?php

namespace Database\Factories\Modules\Customers\Models;

use App\Modules\Customers\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Customer>
 */
class CustomerFactory extends Factory
{
    protected $model = Customer::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'document_type' => fake()->randomElement(['CI', 'NIT', 'PASSPORT']),
            'document_number' => strtoupper(fake()->unique()->bothify('DOC-#####')),
            'nit' => strtoupper(fake()->unique()->bothify('NIT-#####')),
            'name' => fake()->name(),
            'business_name' => fake()->boolean(40) ? fake()->company() : null,
            'address' => fake()->address(),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->unique()->safeEmail(),
            'photo_path' => null,
            'notes' => null,
            'active' => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => ['active' => false]);
    }
}
