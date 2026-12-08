<?php

namespace App\Modules\Sales\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Sales\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PaymentService
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function confirm(Payment $payment, Request $request): Payment
    {
        abort_unless($payment->status === 'pending', 409, 'Solo se pueden confirmar pagos pendientes.');
        abort_unless($payment->sale?->status === 'confirmed', 409, 'La venta asociada no está confirmada.');

        return DB::transaction(function () use ($payment, $request): Payment {
            $payment->update(['status' => 'confirmed', 'paid_at' => now()]);
            $this->audit->handle('confirmed', 'payments', $payment, null, $payment->toArray(), $request);

            return $payment;
        });
    }

    public function reverse(Payment $payment, Request $request): Payment
    {
        abort_unless($payment->status === 'confirmed', 409, 'Solo se pueden reversar pagos confirmados.');

        return DB::transaction(function () use ($payment, $request): Payment {
            $payment->update(['status' => 'reversed']);
            $this->audit->handle('reversed', 'payments', $payment, null, $payment->toArray(), $request);

            return $payment;
        });
    }
}
