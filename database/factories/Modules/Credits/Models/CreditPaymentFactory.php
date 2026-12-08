<?php

namespace Database\Factories\Modules\Credits\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditPayment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CreditPayment>
 */
class CreditPaymentFactory extends Factory
{
    protected $model = CreditPayment::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'credit_id' => Credit::factory(),
            'user_id' => User::factory(),
            'method' => 'cash',
            'amount' => fake()->randomFloat(2, 50, 500),
            'reference' => null,
            'status' => 'confirmed',
            'paid_at' => now(),
            'reversed_at' => null,
            'reversed_by' => null,
            'reversal_reason' => null,
            'notes' => null,
        ];
    }

    public function pending(): static
    {
        return $this->state(fn (): array => [
            'method' => 'qr',
            'reference' => strtoupper(fake()->bothify('QR-#####')),
            'status' => 'pending',
            'paid_at' => null,
        ]);
    }
}
