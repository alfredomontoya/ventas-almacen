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
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $documentType = fake()->randomElement([
            'CI',
            'NIT',
            'PASSPORT',
        ]);

        $isBusiness = $documentType === 'NIT';

        return [
            'document_type' => $documentType,

            'document_number' => fake()->unique()->numerify(
                $documentType === 'PASSPORT'
                    ? '??######'
                    : '########'
            ),

            'nit' => $isBusiness
                ? fake()->unique()->numerify('###########')
                : null,

            'name' => fake()->name(),

            'business_name' => $isBusiness
                ? fake()->company()
                : null,

            'address' => fake()->randomElement([
                'Av. Cristo Redentor',
                'Av. Alemana',
                'Av. Banzer',
                'Av. Santos Dumont',
                'Av. Mutualista',
                'Calle Warnes',
                'Av. Beni',
            ]) . ', ' . fake()->streetAddress(),

            'phone' => '+591 ' . fake()->numerify('7#######'),

            'email' => fake()->boolean(85)
                ? fake()->unique()->safeEmail()
                : null,

            'photo_path' => null,

            'notes' => fake()->optional(0.4)->sentence(),

            'active' => true,
        ];
    }

    /**
     * Crear un cliente empresarial.
     */
    public function business(): static
    {
        return $this->state(fn (): array => [
            'document_type' => 'NIT',
            'document_number' => fake()->unique()->numerify('###########'),
            'nit' => fake()->unique()->numerify('###########'),
            'name' => fake()->name(),
            'business_name' => fake()->company(),
        ]);
    }

    /**
     * Crear un cliente particular.
     */
    public function individual(): static
    {
        return $this->state(fn (): array => [
            'document_type' => 'CI',
            'document_number' => fake()->unique()->numerify('########'),
            'nit' => null,
            'name' => fake()->name(),
            'business_name' => null,
        ]);
    }

    /**
     * Crear clientes activos.
     */
    public function active(): static
    {
        return $this->state(fn (): array => [
            'active' => true,
        ]);
    }

    /**
     * Crear clientes inactivos.
     */
    public function inactive(): static
    {
        return $this->state(fn (): array => [
            'active' => false,
        ]);
    }
}
