<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use Carbon\CarbonImmutable;

class CreditStatusService
{
    public function status(Credit $credit): string
    {
        if ($credit->annulled_at !== null) {
            return 'annulled';
        }

        if ((float) $credit->balance <= 0.009) {
            return 'cancelled';
        }

        $installments = $credit->relationLoaded('installments')
            ? $credit->installments
            : $credit->installments()->get();

        if ($installments->contains(fn (CreditInstallment $row): bool => $this->isOverdue($row))) {
            return 'overdue';
        }

        return (float) $credit->paid_amount > 0 ? 'active' : 'pending';
    }

    public function sync(Credit $credit): Credit
    {
        $credit->forceFill(['status' => $this->status($credit)])->save();

        return $credit;
    }

    private function isOverdue(CreditInstallment $installment): bool
    {
        return (float) $installment->paid_amount < (float) $installment->total_amount
            && CarbonImmutable::parse($installment->due_date)->lt(now()->startOfDay());
    }
}
