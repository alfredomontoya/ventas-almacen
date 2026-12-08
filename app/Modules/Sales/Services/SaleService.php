<?php

namespace App\Modules\Sales\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Credits\Services\CreditService;
use App\Modules\Inventory\Services\InventoryMovementService;
use App\Modules\Sales\Models\Sale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SaleService
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly SaleNumberService $numbers,
        private readonly InventoryMovementService $inventory,
        private readonly CreditService $credits,
        private readonly SaleItemResolver $items,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, Request $request): Sale
    {
        return DB::transaction(function () use ($data, $request): Sale {
            $lines = $this->items->resolve($data['items']);
            $subtotal = round(array_sum(array_column($lines, 'subtotal')), 2);
            $discount = round((float) ($data['discount'] ?? 0), 2);
            $total = round($subtotal - $discount, 2);
            $paymentType = (string) ($data['payment_type'] ?? 'cash');
            $sale = $this->createSale($data, $request, $subtotal, $discount, $total, $paymentType);
            $sale->details()->createMany($lines);
            $this->createPayments($sale, $data['payments'], $request);
            $this->inventory->recordSaleExit($sale, $request);

            if ($paymentType === 'credit') {
                $this->credits->createForSale($sale, $data['credit'], $request);
            }

            $this->audit->handle('created', 'sales', $sale, null, $sale->toArray(), $request);

            return $sale->load(['customer', 'warehouse', 'user', 'details', 'payments', 'credit']);
        });
    }

    public function cancel(Sale $sale, Request $request): Sale
    {
        abort_unless($sale->status === 'confirmed', 409, 'Solo se pueden anular ventas confirmadas.');

        return DB::transaction(function () use ($request, $sale): Sale {
            $sale->update([
                'status' => 'cancelled',
                'cancelled_at' => now(),
                'cancelled_by' => $request->user()?->id,
            ]);
            $this->inventory->recordSaleReturn($sale, $request);
            $this->credits->annulForSale($sale, $request);
            $sale->payments()->where('status', 'pending')->update(['status' => 'cancelled']);
            $sale->payments()->where('status', 'confirmed')->update(['status' => 'reversed']);
            $this->audit->handle('cancelled', 'sales', $sale, null, $sale->toArray(), $request);

            return $sale->load(['customer', 'warehouse', 'user', 'details', 'payments', 'credit']);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createSale(
        array $data,
        Request $request,
        float $subtotal,
        float $discount,
        float $total,
        string $paymentType,
    ): Sale {
        $cash = $this->cashPortion($data['payments']);
        $tendered = round((float) ($data['amount_tendered'] ?? $cash), 2);

        /** @var Sale $sale */
        $sale = Sale::query()->create([
            'number' => $this->numbers->next(),
            'customer_id' => $data['customer_id'] ?? null,
            'warehouse_id' => (int) $data['warehouse_id'],
            'user_id' => (int) $request->user()?->id,
            'sale_date' => $data['sale_date'],
            'payment_type' => $paymentType === 'credit' ? 'credit' : $this->paymentType($data['payments']),
            'subtotal' => $subtotal,
            'discount' => $discount,
            'total' => $total,
            'amount_tendered' => $tendered,
            'change_due' => round(max(0, $tendered - $cash), 2),
            'status' => 'confirmed',
            'confirmed_at' => now(),
            'notes' => $data['notes'] ?? null,
        ]);

        return $sale;
    }

    /**
     * @param  list<array<string, mixed>>  $payments
     */
    private function createPayments(Sale $sale, array $payments, Request $request): void
    {
        foreach ($payments as $payment) {
            $method = (string) $payment['method'];
            $sale->payments()->create([
                'user_id' => (int) $request->user()?->id,
                'method' => $method,
                'amount' => round((float) $payment['amount'], 2),
                'reference' => $payment['reference'] ?? null,
                'status' => $method === 'cash' ? 'confirmed' : 'pending',
                'paid_at' => $method === 'cash' ? now() : null,
                'notes' => $payment['notes'] ?? null,
            ]);
        }
    }

    /**
     * @param  list<array<string, mixed>>  $payments
     */
    private function cashPortion(array $payments): float
    {
        $cash = 0.0;

        foreach ($payments as $payment) {
            if (($payment['method'] ?? null) === 'cash') {
                $cash += (float) $payment['amount'];
            }
        }

        return round($cash, 2);
    }

    /**
     * @param  list<array<string, mixed>>  $payments
     */
    private function paymentType(array $payments): string
    {
        $methods = array_values(array_unique(array_column($payments, 'method')));

        if ($methods === ['cash']) {
            return 'cash';
        }

        if ($methods === ['qr']) {
            return 'qr';
        }

        return 'mixed';
    }
}
