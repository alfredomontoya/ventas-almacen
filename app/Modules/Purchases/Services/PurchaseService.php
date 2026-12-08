<?php

namespace App\Modules\Purchases\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Purchases\Models\Purchase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PurchaseService
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly PurchaseNumberService $numbers,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, Request $request): Purchase
    {
        return DB::transaction(function () use ($data, $request): Purchase {
            $header = $this->header($data, true);
            $purchase = Purchase::query()->create($header);
            $this->syncDetails($purchase, $data['items']);
            $this->audit->handle('created', 'purchases', $purchase, null, $purchase->toArray(), $request);

            return $purchase;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Purchase $purchase, array $data, Request $request): Purchase
    {
        abort_unless($purchase->status === 'draft', 409, 'Solo se pueden editar compras en borrador.');

        return DB::transaction(function () use ($data, $purchase, $request): Purchase {
            $header = $this->header($data, false);
            $oldValues = $purchase->only(array_keys($header));
            $purchase->update($header);
            $this->syncDetails($purchase, $data['items']);
            $this->audit->handle('updated', 'purchases', $purchase, $oldValues, $purchase->only(array_keys($header)), $request);

            return $purchase;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function header(array $data, bool $creating): array
    {
        $subtotal = $this->subtotal($data['items']);
        $discount = round((float) ($data['discount'] ?? 0), 2);
        $header = [
            'supplier_id' => (int) $data['supplier_id'],
            'warehouse_id' => (int) $data['warehouse_id'],
            'purchase_date' => $data['purchase_date'],
            'invoice_number' => $data['invoice_number'] ?? null,
            'notes' => $data['notes'] ?? null,
            'subtotal' => $subtotal,
            'discount' => $discount,
            'total' => round($subtotal - $discount, 2),
        ];

        if ($creating) {
            $header['number'] = $this->numbers->next();
        }

        return $header;
    }

    /**
     * @param  list<array<string, mixed>>  $items
     */
    private function subtotal(array $items): float
    {
        $subtotal = 0.0;

        foreach ($items as $item) {
            $subtotal += (int) $item['quantity'] * (float) $item['unit_price'];
        }

        return round($subtotal, 2);
    }

    /**
     * @param  list<array<string, mixed>>  $items
     */
    private function syncDetails(Purchase $purchase, array $items): void
    {
        $purchase->details()->delete();

        foreach ($items as $item) {
            $purchase->details()->create([
                'product_id' => (int) $item['product_id'],
                'quantity' => (int) $item['quantity'],
                'unit_price' => (float) $item['unit_price'],
                'subtotal' => round((int) $item['quantity'] * (float) $item['unit_price'], 2),
            ]);
        }
    }
}
