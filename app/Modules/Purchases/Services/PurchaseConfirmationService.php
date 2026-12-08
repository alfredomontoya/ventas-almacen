<?php

namespace App\Modules\Purchases\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Inventory\Services\InventoryMovementService;
use App\Modules\Purchases\Models\Purchase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PurchaseConfirmationService
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly InventoryMovementService $movements,
    ) {}

    public function confirm(Purchase $purchase, Request $request): Purchase
    {
        return DB::transaction(function () use ($purchase, $request): Purchase {
            $locked = Purchase::query()->whereKey($purchase->getKey())->lockForUpdate()->firstOrFail();

            if ($locked->status === 'confirmed') {
                return $locked;
            }

            abort_unless($locked->status === 'draft', 409, 'La compra no está en borrador.');
            abort_unless($locked->details()->exists(), 422, 'La compra no tiene productos.');

            $this->registerEntries($locked, $request);
            $locked->forceFill(['status' => 'confirmed', 'confirmed_at' => now()])->save();
            $this->audit->handle('confirmed', 'purchases', $locked, ['status' => 'draft'], ['status' => 'confirmed'], $request);

            return $locked;
        });
    }

    private function registerEntries(Purchase $purchase, Request $request): void
    {
        foreach ($purchase->details()->with('product')->get() as $detail) {
            $this->movements->recordPurchaseEntry($detail, $purchase, $request);
        }
    }
}
