<?php

namespace Database\Factories\Modules\Sales\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Payment>
 */
class PaymentFactory extends Factory
{
    protected $model = Payment::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'sale_id' => Sale::factory(),
            'user_id' => User::factory(),
            'method' => 'cash',
            'amount' => fake()->randomFloat(2, 10, 500),
            'reference' => null,
            'status' => 'confirmed',
            'paid_at' => now(),
            'notes' => null,
        ];
    }

    public function pending(): static
    {
        return $this->state(fn (): array => ['status' => 'pending', 'paid_at' => null]);
    }

    public function qr(): static
    {
        return $this->state(fn (): array => ['method' => 'qr', 'reference' => strtoupper(fake()->bothify('QR-#####'))]);
    }
}
