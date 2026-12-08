<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

class CreditPresenter
{
    public function __construct(private readonly CreditStatusService $statuses) {}

    /**
     * @return array<string, mixed>
     */
    public function row(Credit $credit): array
    {
        $installments = $credit->relationLoaded('installments')
            ? $credit->installments
            : $credit->installments()->get();
        $next = $installments
            ->filter(fn (CreditInstallment $row): bool => (float) $row->paid_amount < (float) $row->total_amount)
            ->sortBy('due_date')
            ->first();

        return [
            'id' => (int) $credit->id,
            'number' => $credit->number,
            'sale_number' => $credit->sale?->number,
            'customer_name' => $credit->customer?->name,
            'customer_id' => (int) $credit->customer_id,
            'start_date' => $this->dateValue($credit->start_date),
            'first_due_date' => $this->dateValue($credit->first_due_date),
            'next_due_date' => $next === null ? null : $this->dateValue($next->due_date),
            'frequency' => $credit->frequency,
            'installments_count' => (int) $credit->installments_count,
            'installment_amount' => (string) $credit->installment_amount,
            'down_payment' => (string) $credit->down_payment,
            'principal_amount' => (string) $credit->principal_amount,
            'interest_rate' => (string) $credit->interest_rate,
            'interest_total' => (string) $credit->interest_total,
            'total_amount' => (string) $credit->total_amount,
            'paid_amount' => (string) $credit->paid_amount,
            'balance' => (string) $credit->balance,
            'status' => $this->statuses->status($credit),
            'overdue_count' => $installments->filter(fn (CreditInstallment $row): bool => $this->isOverdue($row))->count(),
            'user_name' => $credit->user?->name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function full(Credit $credit): array
    {
        return $this->row($credit) + [
            'notes' => $credit->notes,
            'annulled_at' => $this->isoValue($credit->annulled_at),
            'annulled_by_name' => $credit->annuller?->name,
            'customer' => [
                'document_type' => $credit->customer?->document_type,
                'document_number' => $credit->customer?->document_number,
                'phone' => $credit->customer?->phone,
                'email' => $credit->customer?->email,
            ],
            'sale_total' => (string) $credit->sale?->total,
            'installments' => $credit->installments->map(
                fn (CreditInstallment $row): array => $this->installment($row)
            )->all(),
            'payments' => $credit->payments->map(
                fn (CreditPayment $payment): array => $this->payment($payment)
            )->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function installment(CreditInstallment $installment): array
    {
        return [
            'id' => (int) $installment->id,
            'number' => (int) $installment->number,
            'due_date' => $this->dateValue($installment->due_date),
            'principal_amount' => (string) $installment->principal_amount,
            'interest_amount' => (string) $installment->interest_amount,
            'total_amount' => (string) $installment->total_amount,
            'paid_principal' => (string) $installment->paid_principal,
            'paid_interest' => (string) $installment->paid_interest,
            'paid_amount' => (string) $installment->paid_amount,
            'balance' => number_format((float) $installment->total_amount - (float) $installment->paid_amount, 2, '.', ''),
            'status' => $this->installmentStatus($installment),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function payment(CreditPayment $payment): array
    {
        return [
            'id' => (int) $payment->id,
            'method' => $payment->method,
            'amount' => (string) $payment->amount,
            'reference' => $payment->reference,
            'status' => $payment->status,
            'paid_at' => $this->isoValue($payment->paid_at),
            'reversed_at' => $this->isoValue($payment->reversed_at),
            'reversal_reason' => $payment->reversal_reason,
            'user_name' => $payment->user?->name,
        ];
    }

    private function installmentStatus(CreditInstallment $installment): string
    {
        if ($installment->status === 'cancelled') {
            return 'cancelled';
        }

        if ((float) $installment->paid_amount >= (float) $installment->total_amount) {
            return 'paid';
        }

        if ($this->isOverdue($installment)) {
            return 'overdue';
        }

        return (float) $installment->paid_amount > 0 ? 'partial' : 'pending';
    }

    private function isOverdue(CreditInstallment $installment): bool
    {
        return (float) $installment->paid_amount < (float) $installment->total_amount
            && CarbonImmutable::parse($installment->due_date)->lt(now()->startOfDay());
    }

    private function dateValue(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toDateString();
        }

        return is_string($value) && $value !== '' ? $value : null;
    }

    private function isoValue(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toISOString();
        }

        return is_string($value) && $value !== '' ? $value : null;
    }
}
