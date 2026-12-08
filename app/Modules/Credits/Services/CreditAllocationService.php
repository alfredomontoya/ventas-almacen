<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use Illuminate\Support\Collection;

class CreditAllocationService
{
    public function __construct(private readonly CreditStatusService $statuses) {}

    public function sync(Credit $credit): Credit
    {
        $installments = $credit->installments()->orderBy('number')->get();
        $payments = $credit->payments()
            ->where('status', 'confirmed')
            ->orderBy('paid_at')
            ->orderBy('id')
            ->get();

        foreach ($installments as $installment) {
            $installment->forceFill([
                'paid_principal' => 0,
                'paid_interest' => 0,
                'paid_amount' => 0,
                'status' => 'pending',
                'paid_at' => null,
            ]);
        }

        foreach ($payments as $payment) {
            $this->allocate($installments, $payment);
        }

        foreach ($installments as $installment) {
            $this->saveInstallment($installment);
        }

        return $this->saveCredit($credit, $installments, $payments);
    }

    /**
     * @param  Collection<int, CreditInstallment>  $installments
     */
    private function allocate($installments, CreditPayment $payment): void
    {
        $remaining = $this->cents((float) $payment->amount);

        foreach ($installments as $installment) {
            if ($remaining <= 0) {
                return;
            }

            $remaining = $this->allocateInterest($installment, $remaining);
            $remaining = $this->allocatePrincipal($installment, $remaining);

            if ($this->isPaid($installment) && $installment->paid_at === null) {
                $installment->paid_at = $payment->paid_at ?? now();
            }
        }
    }

    private function allocateInterest(CreditInstallment $installment, int $remaining): int
    {
        $due = max(0, $this->cents((float) $installment->interest_amount) - $this->cents((float) $installment->paid_interest));
        $paid = min($remaining, $due);

        if ($paid > 0) {
            $installment->paid_interest = $this->money($this->cents((float) $installment->paid_interest) + $paid);
        }

        return $remaining - $paid;
    }

    private function allocatePrincipal(CreditInstallment $installment, int $remaining): int
    {
        $due = max(0, $this->cents((float) $installment->principal_amount) - $this->cents((float) $installment->paid_principal));
        $paid = min($remaining, $due);

        if ($paid > 0) {
            $installment->paid_principal = $this->money($this->cents((float) $installment->paid_principal) + $paid);
        }

        return $remaining - $paid;
    }

    /**
     * @param  Collection<int, CreditInstallment>  $installments
     * @param  Collection<int, CreditPayment>  $payments
     */
    private function saveCredit(Credit $credit, $installments, $payments): Credit
    {
        $paid = $payments->sum(fn (CreditPayment $payment): int => $this->cents((float) $payment->amount));
        $total = $this->cents((float) $credit->total_amount);
        $credit->forceFill([
            'paid_amount' => $this->money($paid),
            'balance' => $this->money(max(0, $total - $paid)),
        ]);
        $credit->setRelation('installments', $installments);
        $credit->forceFill(['status' => $this->statuses->status($credit)])->save();

        return $credit;
    }

    private function saveInstallment(CreditInstallment $installment): void
    {
        $paid = $this->cents((float) $installment->paid_principal) + $this->cents((float) $installment->paid_interest);
        $total = $this->cents((float) $installment->total_amount);
        $status = $paid >= $total ? 'paid' : ($paid > 0 ? 'partial' : 'pending');
        $installment->forceFill(['paid_amount' => $this->money($paid), 'status' => $status])->save();
    }

    private function isPaid(CreditInstallment $installment): bool
    {
        $paid = $this->cents((float) $installment->paid_principal) + $this->cents((float) $installment->paid_interest);

        return $paid >= $this->cents((float) $installment->total_amount);
    }

    private function cents(float $amount): int
    {
        return (int) round($amount * 100);
    }

    private function money(int $cents): string
    {
        return number_format($cents / 100, 2, '.', '');
    }
}
