<?php

namespace App\Modules\Sales\Services;

use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use App\Modules\Sales\Models\SaleDetail;
use Carbon\CarbonInterface;

class SalePresenter
{
    /**
     * @return array<string, mixed>
     */
    public function row(Sale $sale): array
    {
        return [
            'id' => (int) $sale->id,
            'number' => $sale->number,
            'customer_name' => $sale->customer_id === null ? 'Consumidor final' : $sale->customer->name,
            'warehouse_name' => $sale->warehouse->name,
            'sale_date' => $this->dateValue($sale->sale_date),
            'total' => (string) $sale->total,
            'status' => $sale->status,
            'payment_type' => $sale->payment_type,
            'payment_status' => $this->paymentStatus($sale),
            'details_count' => $sale->details->count(),
            'user_name' => $sale->user?->name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function full(Sale $sale): array
    {
        return $this->row($sale) + [
            'customer_id' => $sale->customer_id,
            'warehouse_id' => (int) $sale->warehouse_id,
            'subtotal' => (string) $sale->subtotal,
            'discount' => (string) $sale->discount,
            'amount_tendered' => (string) $sale->amount_tendered,
            'change_due' => (string) $sale->change_due,
            'notes' => $sale->notes,
            'confirmed_at' => $this->isoValue($sale->confirmed_at),
            'cancelled_at' => $this->isoValue($sale->cancelled_at),
            'details' => $sale->details->map(fn (SaleDetail $detail): array => $this->detail($detail))->all(),
            'payments' => $sale->payments->map(fn (Payment $payment): array => $this->payment($payment))->all(),
            'credit' => $this->credit($sale),
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    private function credit(Sale $sale): ?array
    {
        $credit = $sale->credit;

        if ($credit === null) {
            return null;
        }

        return [
            'id' => (int) $credit->id,
            'number' => $credit->number,
            'status' => $credit->status,
            'frequency' => $credit->frequency,
            'installments_count' => (int) $credit->installments_count,
            'installment_amount' => (string) $credit->installment_amount,
            'first_due_date' => $this->dateValue($credit->first_due_date),
            'down_payment' => (string) $credit->down_payment,
            'principal_amount' => (string) $credit->principal_amount,
            'interest_rate' => (string) $credit->interest_rate,
            'interest_total' => (string) $credit->interest_total,
            'total_amount' => (string) $credit->total_amount,
            'paid_amount' => (string) $credit->paid_amount,
            'balance' => (string) $credit->balance,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function detail(SaleDetail $detail): array
    {
        return [
            'id' => (int) $detail->id,
            'item_type' => $detail->item_type,
            'item_id' => (int) ($detail->product_id ?? $detail->combo_id ?? $detail->service_id),
            'name' => $detail->name,
            'sku' => $detail->sku,
            'quantity' => (int) $detail->quantity,
            'unit_price' => (string) $detail->unit_price,
            'discount' => (string) $detail->discount,
            'subtotal' => (string) $detail->subtotal,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function payment(Payment $payment): array
    {
        return [
            'id' => (int) $payment->id,
            'method' => $payment->method,
            'amount' => (string) $payment->amount,
            'reference' => $payment->reference,
            'status' => $payment->status,
            'paid_at' => $this->isoValue($payment->paid_at),
        ];
    }

    private function paymentStatus(Sale $sale): string
    {
        if ($sale->payment_type === 'credit') {
            return 'financed';
        }

        if ($sale->payments->contains(fn (Payment $payment): bool => $payment->status === 'pending')) {
            return 'pending';
        }

        $paid = $sale->payments
            ->filter(fn (Payment $payment): bool => $payment->status === 'confirmed')
            ->sum(fn (Payment $payment): float => (float) $payment->amount);

        return $paid >= (float) $sale->total ? 'paid' : 'partial';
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
