<?php

namespace Database\Factories\Modules\Credits\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Credits\Models\Credit;
use App\Modules\Customers\Models\Customer;
use App\Modules\Sales\Models\Sale;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Credit>
 */
class CreditFactory extends Factory
{
    protected $model = Credit::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $principal = fake()->randomFloat(2, 500, 5000);

        return [
            'number' => strtoupper(fake()->unique()->bothify('CRE-#####')),
            'sale_id' => Sale::factory(),
            'customer_id' => Customer::factory(),
            'user_id' => User::factory(),
            'start_date' => now()->toDateString(),
            'first_due_date' => now()->addMonth()->toDateString(),
            'frequency' => 'monthly',
            'installments_count' => 6,
            'installment_amount' => round($principal / 6, 2),
            'down_payment' => 0,
            'principal_amount' => $principal,
            'interest_rate' => 3,
            'interest_total' => 0,
            'total_amount' => $principal,
            'paid_amount' => 0,
            'balance' => $principal,
            'status' => 'pending',
            'annulled_at' => null,
            'annulled_by' => null,
            'notes' => null,
        ];
    }

    public function active(): static
    {
        return $this->state(fn (): array => ['status' => 'active']);
    }

    public function annulled(): static
    {
        return $this->state(fn (): array => [
            'status' => 'annulled',
            'annulled_at' => now(),
        ]);
    }
}
