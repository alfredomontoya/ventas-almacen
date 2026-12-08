<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\CreditInstallment;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;

class CreditAlertService
{
    private const LIMIT = 8;

    /**
     * @return array{overdue: list<array<string, mixed>>, upcoming: list<array<string, mixed>>}
     */
    public function summary(): array
    {
        $today = CarbonImmutable::today();

        return [
            'overdue' => $this->rows(
                $this->query()->whereDate('due_date', '<', $today->toDateString())
            ),
            'upcoming' => $this->rows(
                $this->query()
                    ->whereDate('due_date', '>=', $today->toDateString())
                    ->whereDate('due_date', '<=', $today->addDays(7)->toDateString())
            ),
        ];
    }

    /**
     * @return Builder<CreditInstallment>
     */
    private function query(): Builder
    {
        return CreditInstallment::query()
            ->with(['credit.customer'])
            ->whereHas('credit', fn (Builder $credit) => $credit
                ->whereNull('annulled_at')
                ->where('status', '!=', 'annulled'))
            ->whereColumn('paid_amount', '<', 'total_amount')
            ->where('status', '!=', 'cancelled')
            ->orderBy('due_date')
            ->limit(self::LIMIT);
    }

    /**
     * @param  Builder<CreditInstallment>  $query
     * @return list<array<string, mixed>>
     */
    private function rows(Builder $query): array
    {
        return $query->get()->map(fn (CreditInstallment $installment): array => [
            'id' => (int) $installment->id,
            'credit_id' => (int) $installment->credit_id,
            'credit_number' => $installment->credit?->number,
            'customer_name' => $installment->credit?->customer?->name,
            'due_date' => CarbonImmutable::parse($installment->due_date)->toDateString(),
            'total_amount' => (string) $installment->total_amount,
            'paid_amount' => (string) $installment->paid_amount,
            'balance' => number_format(
                (float) $installment->total_amount - (float) $installment->paid_amount,
                2,
                '.',
                ''
            ),
        ])->all();
    }
}
