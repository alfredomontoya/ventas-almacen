<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class CreditReportService
{
    /**
     * @return array<string, mixed>
     */
    public function totals(Request $request): array
    {
        $active = Credit::query()->whereNull('annulled_at')->where('status', '!=', 'annulled');
        $overdue = CreditInstallment::query()
            ->whereHas('credit', fn (Builder $credit) => $credit
                ->whereNull('annulled_at')
                ->where('status', '!=', 'annulled'))
            ->whereColumn('paid_amount', '<', 'total_amount')
            ->where('status', '!=', 'cancelled')
            ->whereDate('due_date', '<', CarbonImmutable::today()->toDateString());

        return [
            'credits_count' => (clone $active)->where('balance', '>', 0)->count(),
            'portfolio' => $this->money((float) (clone $active)->sum('balance')),
            'overdue_count' => (clone $overdue)->count(),
            'overdue_amount' => $this->money($this->overdueAmount(clone $overdue)),
            'received' => $this->money($this->received($request)),
        ];
    }

    /**
     * @param  Builder<CreditInstallment>  $query
     */
    private function overdueAmount(Builder $query): float
    {
        return (float) $query->get()->sum(
            fn (CreditInstallment $installment): float => (float) $installment->total_amount
                - (float) $installment->paid_amount
        );
    }

    private function received(Request $request): float
    {
        return (float) CreditPayment::query()
            ->where('status', 'confirmed')
            ->when($request->filled('from'), fn (Builder $query) => $query
                ->whereDate('paid_at', '>=', $request->input('from')))
            ->when($request->filled('to'), fn (Builder $query) => $query
                ->whereDate('paid_at', '<=', $request->input('to')))
            ->sum('amount');
    }

    private function money(float $value): string
    {
        return number_format($value, 2, '.', '');
    }
}
