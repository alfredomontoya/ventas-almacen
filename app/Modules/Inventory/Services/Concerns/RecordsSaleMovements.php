<?php

namespace App\Modules\Inventory\Services\Concerns;

use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Sales\Models\Sale;
use App\Modules\Sales\Models\SaleDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

trait RecordsSaleMovements
{
    public function recordSaleExit(Sale $sale, Request $request): void
    {
        $this->applySaleStock($sale, -1, 'sale_out', $sale->confirmed_at ?? now(), $request);
    }

    public function recordSaleReturn(Sale $sale, Request $request): void
    {
        $this->applySaleStock($sale, 1, 'sale_return', $sale->cancelled_at ?? now(), $request);
    }

    private function applySaleStock(Sale $sale, int $direction, string $type, mixed $happenedAt, Request $request): void
    {
        DB::transaction(function () use ($direction, $happenedAt, $request, $sale, $type): void {
            $requirements = $this->saleRequirements($sale);
            if ($requirements === []) {
                return;
            }

            $rows = $this->lockedSaleRows($sale, $requirements);
            $this->assertSaleStock($rows, $requirements, $direction);
            $this->persistSaleStock($sale, $rows, $requirements, $direction, $type, $happenedAt, $request);
        });
    }

    /**
     * @return array<int, int>
     */
    private function saleRequirements(Sale $sale): array
    {
        $sale->loadMissing(['details.product', 'details.combo.items']);
        $requirements = [];

        foreach ($sale->details as $detail) {
            $this->addSaleDetail($requirements, $detail);
        }

        return $requirements;
    }

    /**
     * @param  array<int, int>  $requirements
     */
    private function addSaleDetail(array &$requirements, SaleDetail $detail): void
    {
        if ($detail->item_type === 'product' && $detail->product_id !== null) {
            $productId = (int) $detail->product_id;
            $requirements[$productId] = ($requirements[$productId] ?? 0) + (int) $detail->quantity;
        }

        if ($detail->item_type === 'combo' && $detail->combo !== null) {
            foreach ($detail->combo->items as $item) {
                $productId = (int) $item->product_id;
                $quantity = (int) $item->quantity * (int) $detail->quantity;
                $requirements[$productId] = ($requirements[$productId] ?? 0) + $quantity;
            }
        }
    }

    /**
     * @param  array<int, int>  $requirements
     * @return array<int, Inventory>
     */
    private function lockedSaleRows(Sale $sale, array $requirements): array
    {
        $productIds = array_keys($requirements);
        $warehouseId = (int) $sale->warehouse_id;

        foreach ($productIds as $productId) {
            Inventory::query()->firstOrCreate(
                ['product_id' => $productId, 'warehouse_id' => $warehouseId],
                ['quantity' => 0]
            );
        }

        return Inventory::query()
            ->where('warehouse_id', $warehouseId)
            ->whereIn('product_id', $productIds)
            ->orderBy('product_id')
            ->lockForUpdate()
            ->get()
            ->keyBy('product_id')
            ->all();
    }

    /**
     * @param  array<int, Inventory>  $rows
     * @param  array<int, int>  $requirements
     */
    private function assertSaleStock(array $rows, array $requirements, int $direction): void
    {
        if ($direction > 0) {
            return;
        }

        foreach ($requirements as $productId => $quantity) {
            $row = $rows[$productId] ?? null;
            abort_if($row === null || (int) $row->quantity < $quantity, 422, 'Stock insuficiente para completar la venta.');
        }
    }

    /**
     * @param  array<int, Inventory>  $rows
     * @param  array<int, int>  $requirements
     */
    private function persistSaleStock(
        Sale $sale,
        array $rows,
        array $requirements,
        int $direction,
        string $type,
        mixed $happenedAt,
        Request $request
    ): void {
        foreach ($requirements as $productId => $quantity) {
            $row = $rows[$productId];
            $balance = (int) $row->quantity + ($direction * $quantity);
            $row->update(['quantity' => $balance]);
            $movement = $this->saleMovement($sale, $productId, $quantity, $direction, $type, $balance, $happenedAt, $request);
            $this->audit->handle('created', 'inventory_movements', $movement, null, $movement->toArray(), $request);
        }
    }

    private function saleMovement(
        Sale $sale,
        int $productId,
        int $quantity,
        int $direction,
        string $type,
        int $balance,
        mixed $happenedAt,
        Request $request
    ): InventoryMovement {
        $product = Product::query()->findOrFail($productId);

        /** @var InventoryMovement $movement */
        $movement = $this->createMovement([
            'product_id' => $productId,
            'warehouse_id' => $sale->warehouse_id,
            'user_id' => $request->user()?->id,
            'type' => $type,
            'quantity' => $direction * $quantity,
            'balance_after' => $balance,
            'unit_cost' => $product->purchase_price,
            'notes' => 'Venta '.$sale->number,
            'happened_at' => $happenedAt,
            'reference_type' => $sale->getMorphClass(),
            'reference_id' => $sale->getKey(),
        ]);

        return $movement;
    }
}
