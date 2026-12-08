<?php

namespace Database\Factories\Modules\Credits\Models;

use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CreditInstallment>
 */
class CreditInstallmentFactory extends Factory
{
    protected $model = CreditInstallment::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $principal = fake()->randomFloat(2, 100, 500);
        $interest = round($principal * 0.03, 2);

        return [
            'credit_id' => Credit::factory(),
            'number' => fake()->unique()->numberBetween(1, 120),
            'due_date' => now()->addMonth()->toDateString(),
            'principal_amount' => $principal,
            'interest_amount' => $interest,
            'total_amount' => round($principal + $interest, 2),
            'paid_principal' => 0,
            'paid_interest' => 0,
            'paid_amount' => 0,
            'status' => 'pending',
            'paid_at' => null,
        ];
    }
}
