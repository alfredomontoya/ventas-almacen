<?php

namespace App\Modules\Credits\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditPayment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreditPaymentService
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly CreditAllocationService $allocation,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function register(Credit $credit, array $data, Request $request): CreditPayment
    {
        return DB::transaction(function () use ($credit, $data, $request): CreditPayment {
            $locked = Credit::query()->whereKey($credit->getKey())->lockForUpdate()->firstOrFail();
            $this->ensurePayable($locked);
            $amount = round((float) $data['amount'], 2);
            $this->ensureAmount($locked, $amount);
            $method = (string) $data['method'];
            $payment = $locked->payments()->create([
                'user_id' => $request->user()?->id,
                'method' => $method,
                'amount' => $amount,
                'reference' => $data['reference'] ?? null,
                'status' => $method === 'cash' ? 'confirmed' : 'pending',
                'paid_at' => $method === 'cash' ? now() : null,
                'notes' => $data['notes'] ?? null,
            ]);

            if ($payment->status === 'confirmed') {
                $this->allocation->sync($locked);
            }

            $this->audit->handle('created', 'credit_payments', $payment, null, $payment->toArray(), $request);

            return $payment->fresh(['user']);
        });
    }

    public function confirm(CreditPayment $payment, Request $request): CreditPayment
    {
        return DB::transaction(function () use ($payment, $request): CreditPayment {
            $locked = CreditPayment::query()->whereKey($payment->getKey())->lockForUpdate()->firstOrFail();
            abort_unless($locked->status === 'pending', 409, 'Solo se pueden confirmar pagos pendientes.');
            $credit = Credit::query()->whereKey($locked->credit_id)->lockForUpdate()->firstOrFail();
            $this->ensurePayable($credit);
            $this->ensureAmount($credit, (float) $locked->amount, $locked->id);
            $locked->update(['status' => 'confirmed', 'paid_at' => now()]);
            $this->allocation->sync($credit);
            $this->audit->handle('confirmed', 'credit_payments', $locked, null, $locked->toArray(), $request);

            return $locked->fresh(['user']);
        });
    }

    public function reverse(CreditPayment $payment, Request $request): CreditPayment
    {
        return DB::transaction(function () use ($payment, $request): CreditPayment {
            $locked = CreditPayment::query()->whereKey($payment->getKey())->lockForUpdate()->firstOrFail();
            abort_unless($locked->status === 'confirmed', 409, 'Solo se pueden reversar pagos confirmados.');
            $credit = Credit::query()->whereKey($locked->credit_id)->lockForUpdate()->firstOrFail();
            $locked->forceFill([
                'status' => 'reversed',
                'reversed_at' => now(),
                'reversed_by' => $request->user()?->id,
                'reversal_reason' => $request->input('reason') ?: 'Reversión autorizada.',
            ])->save();
            $this->allocation->sync($credit);
            $this->audit->handle('reversed', 'credit_payments', $locked, null, $locked->toArray(), $request);

            return $locked->fresh(['user']);
        });
    }

    private function ensurePayable(Credit $credit): void
    {
        abort_if($credit->annulled_at !== null || $credit->status === 'annulled', 409, 'El crédito está anulado.');
        abort_if((float) $credit->balance <= 0.009, 409, 'El crédito ya está cancelado.');
    }

    private function ensureAmount(Credit $credit, float $amount, ?int $excludingPaymentId = null): void
    {
        abort_if($amount <= 0, 422, 'El importe del pago debe ser mayor a cero.');
        $reserved = (float) $credit->payments()
            ->where('status', 'pending')
            ->when($excludingPaymentId !== null, fn ($query) => $query->whereKeyNot($excludingPaymentId))
            ->sum('amount');
        $available = round((float) $credit->balance - $reserved, 2);
        abort_if($amount > $available + 0.009, 422, 'El pago supera el saldo pendiente del crédito.');
    }
}
