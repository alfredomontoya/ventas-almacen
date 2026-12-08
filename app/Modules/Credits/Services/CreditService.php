<?php

namespace App\Modules\Credits\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Credits\Models\Credit;
use App\Modules\Sales\Models\Sale;
use App\Modules\Settings\Services\CompanySettingsService;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreditService
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly CreditNumberService $numbers,
        private readonly CreditCalculator $calculator,
        private readonly CompanySettingsService $settings,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function createForSale(Sale $sale, array $data, Request $request): Credit
    {
        return DB::transaction(function () use ($data, $request, $sale): Credit {
            abort_if($sale->credit()->exists(), 409, 'La venta ya tiene un crédito asociado.');
            $downPayment = round((float) ($data['down_payment'] ?? 0), 2);
            $principal = round((float) $sale->total - $downPayment, 2);
            abort_if($principal <= 0, 422, 'La cuota inicial debe ser menor al total de la venta.');
            $rate = round((float) ($data['interest_rate'] ?? $this->settings->get()->interest_rate), 2);
            $schedule = $this->calculator->build(
                $principal,
                $rate,
                (int) $data['installments_count'],
                (string) $data['first_due_date'],
                (string) $data['frequency'],
            );
            $credit = Credit::query()->create([
                'number' => $this->numbers->next(),
                'sale_id' => $sale->id,
                'customer_id' => $sale->customer_id,
                'user_id' => $request->user()?->id,
                'start_date' => CarbonImmutable::parse($sale->sale_date)->toDateString(),
                'first_due_date' => $data['first_due_date'],
                'frequency' => $data['frequency'],
                'installments_count' => $data['installments_count'],
                'installment_amount' => $schedule['installment_amount'],
                'down_payment' => $downPayment,
                'principal_amount' => $principal,
                'interest_rate' => $rate,
                'interest_total' => $schedule['interest_total'],
                'total_amount' => $schedule['total_amount'],
                'paid_amount' => 0,
                'balance' => $schedule['total_amount'],
                'status' => 'pending',
                'notes' => $data['notes'] ?? null,
            ]);
            $this->createInstallments($credit, $schedule['installments']);
            $this->audit->handle('created', 'credits', $credit, null, $credit->toArray(), $request);

            return $credit->load(['customer', 'sale', 'installments', 'payments']);
        });
    }

    public function annulForSale(Sale $sale, Request $request): void
    {
        if (! $sale->credit()->exists()) {
            return;
        }

        DB::transaction(function () use ($request, $sale): void {
            $credit = $sale->credit()->lockForUpdate()->firstOrFail();
            if ($credit->annulled_at !== null) {
                return;
            }

            $oldValues = $credit->toArray();
            $this->reversePayments($credit, $sale, $request);
            $credit->installments()->update([
                'paid_principal' => 0,
                'paid_interest' => 0,
                'paid_amount' => 0,
                'status' => 'cancelled',
                'paid_at' => null,
            ]);
            $credit->forceFill([
                'status' => 'annulled',
                'annulled_at' => now(),
                'annulled_by' => $request->user()?->id,
                'paid_amount' => 0,
                'balance' => 0,
            ])->save();
            $this->audit->handle('annulled', 'credits', $credit, $oldValues, $credit->toArray(), $request);
        });
    }

    /**
     * @param  list<array<string, mixed>>  $installments
     */
    private function createInstallments(Credit $credit, array $installments): void
    {
        foreach ($installments as $installment) {
            $credit->installments()->create($installment);
        }
    }

    private function reversePayments(Credit $credit, Sale $sale, Request $request): void
    {
        $payments = $credit->payments()->lockForUpdate()->get();

        foreach ($payments as $payment) {
            $status = $payment->status === 'confirmed' ? 'reversed' : 'cancelled';
            $payment->forceFill([
                'status' => $status,
                'reversed_at' => now(),
                'reversed_by' => $request->user()?->id,
                'reversal_reason' => "Anulación de la venta {$sale->number}.",
            ])->save();
        }
    }
}
