<?php

namespace App\Modules\Inventory\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Inventory\Services\Concerns\RecordsSaleMovements;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Purchases\Models\PurchaseDetail;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InventoryMovementService
{
    use RecordsSaleMovements;

    public function __construct(private readonly LogAuditAction $audit) {}

    public function recordPurchaseEntry(PurchaseDetail $detail, Purchase $purchase, Request $request): void
    {
        DB::transaction(function () use ($detail, $purchase, $request): void {
            $inventory = $this->inventoryRow((int) $detail->product_id, (int) $purchase->warehouse_id);

            if ($this->purchaseEntryExists($detail, $purchase)) {
                return;
            }

            $balance = (int) $inventory->quantity + (int) $detail->quantity;
            $inventory->update(['quantity' => $balance]);
            $movement = $this->createMovement([
                'product_id' => $detail->product_id,
                'warehouse_id' => $purchase->warehouse_id,
                'user_id' => $request->user()?->id,
                'type' => 'purchase_in',
                'quantity' => (int) $detail->quantity,
                'balance_after' => $balance,
                'unit_cost' => $detail->unit_price,
                'notes' => 'Compra '.$purchase->number,
                'happened_at' => $purchase->confirmed_at ?? now(),
                'reference_type' => $purchase->getMorphClass(),
                'reference_id' => $purchase->getKey(),
            ]);
            $this->audit->handle('created', 'inventory_movements', $movement, null, $movement->toArray(), $request);
        });
    }

    public function adjust(Product $product, Warehouse $warehouse, int $quantity, ?string $notes, Request $request): InventoryMovement
    {
        return DB::transaction(function () use ($notes, $product, $quantity, $request, $warehouse): InventoryMovement {
            $inventory = $this->inventoryRow($product->id, $warehouse->id);
            $balance = (int) $inventory->quantity + $quantity;
            abort_unless($balance >= 0, 422, 'El ajuste dejaría stock negativo.');

            $inventory->update(['quantity' => $balance]);
            $movement = $this->createMovement([
                'product_id' => $product->id,
                'warehouse_id' => $warehouse->id,
                'user_id' => $request->user()?->id,
                'type' => $quantity > 0 ? 'adjust_in' : 'adjust_out',
                'quantity' => $quantity,
                'balance_after' => $balance,
                'unit_cost' => null,
                'notes' => $notes,
                'happened_at' => now(),
            ]);
            $this->audit->handle('created', 'inventory_movements', $movement, null, $movement->toArray(), $request);

            return $movement;
        });
    }

    public function transfer(Product $product, Warehouse $source, Warehouse $destination, int $quantity, ?string $notes, Request $request): void
    {
        abort_if($source->id === $destination->id, 422, 'Los almacenes deben ser diferentes.');
        abort_if($quantity <= 0, 422, 'La cantidad debe ser mayor a cero.');

        DB::transaction(function () use ($notes, $product, $quantity, $request, $destination, $source): void {
            [$from, $to] = $this->lockedRows($product->id, $source->id, $destination->id);
            abort_if((int) $from->quantity < $quantity, 422, 'Stock insuficiente en el almacén de origen.');

            $from->update(['quantity' => (int) $from->quantity - $quantity]);
            $to->update(['quantity' => (int) $to->quantity + $quantity]);
            $this->createMovement([
                'product_id' => $product->id,
                'warehouse_id' => $source->id,
                'destination_warehouse_id' => $destination->id,
                'user_id' => $request->user()?->id,
                'type' => 'transfer_out',
                'quantity' => -$quantity,
                'balance_after' => (int) $from->quantity,
                'unit_cost' => null,
                'notes' => $notes,
                'happened_at' => now(),
            ]);
            $this->createMovement([
                'product_id' => $product->id,
                'warehouse_id' => $destination->id,
                'user_id' => $request->user()?->id,
                'type' => 'transfer_in',
                'quantity' => $quantity,
                'balance_after' => (int) $to->quantity,
                'unit_cost' => null,
                'notes' => $notes,
                'happened_at' => now(),
            ]);
            $this->audit->handle('transferred', 'inventory_movements', null, null, [
                'product_id' => $product->id,
                'from_warehouse_id' => $source->id,
                'to_warehouse_id' => $destination->id,
                'quantity' => $quantity,
            ], $request);
        });
    }

    private function inventoryRow(int $productId, int $warehouseId): Inventory
    {
        Inventory::query()->firstOrCreate([
            'product_id' => $productId,
            'warehouse_id' => $warehouseId,
        ], ['quantity' => 0]);

        /** @var Inventory $inventory */
        $inventory = Inventory::query()
            ->where('product_id', $productId)
            ->where('warehouse_id', $warehouseId)
            ->lockForUpdate()
            ->firstOrFail();

        return $inventory;
    }

    private function purchaseEntryExists(PurchaseDetail $detail, Purchase $purchase): bool
    {
        return InventoryMovement::query()
            ->where('reference_type', $purchase->getMorphClass())
            ->where('reference_id', $purchase->getKey())
            ->where('product_id', $detail->product_id)
            ->where('warehouse_id', $purchase->warehouse_id)
            ->where('type', 'purchase_in')
            ->exists();
    }

    /**
     * @return array{0:Inventory,1:Inventory}
     */
    private function lockedRows(int $productId, int $sourceId, int $destinationId): array
    {
        $ids = [$sourceId, $destinationId];
        sort($ids);
        $this->ensureRows($productId, $ids);

        $rows = Inventory::query()
            ->where('product_id', $productId)
            ->whereIn('warehouse_id', $ids)
            ->orderBy('warehouse_id')
            ->lockForUpdate()
            ->get()
            ->keyBy('warehouse_id');

        /** @var Inventory $from */
        $from = $rows->get($sourceId);
        /** @var Inventory $to */
        $to = $rows->get($destinationId);

        return [$from, $to];
    }

    /**
     * @param  list<int>  $warehouseIds
     */
    private function ensureRows(int $productId, array $warehouseIds): void
    {
        foreach ($warehouseIds as $warehouseId) {
            Inventory::query()->firstOrCreate([
                'product_id' => $productId,
                'warehouse_id' => $warehouseId,
            ], ['quantity' => 0]);
        }
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createMovement(array $data): InventoryMovement
    {
        /** @var InventoryMovement $movement */
        $movement = InventoryMovement::query()->create($data);

        return $movement;
    }
}
