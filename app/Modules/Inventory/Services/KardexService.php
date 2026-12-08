<?php

namespace App\Modules\Inventory\Services;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Modules\Inventory\Models\InventoryMovement;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

class KardexService
{
    use HandlesTableQuery;

    public function paginate(Request $request): LengthAwarePaginator
    {
        $query = InventoryMovement::query()
            ->join('products', 'products.id', '=', 'inventory_movements.product_id')
            ->join('warehouses', 'warehouses.id', '=', 'inventory_movements.warehouse_id')
            ->select('inventory_movements.*')
            ->with(['product', 'warehouse', 'destinationWarehouse', 'user']);

        $this->applyFilters($query, $request);

        return $this->applyTableSort(
            $query,
            $request,
            [
                'product' => 'products.name',
                'warehouse' => 'inventory_movements.warehouse_id',
                'type' => 'inventory_movements.type',
                'quantity' => 'inventory_movements.quantity',
                'balance' => 'inventory_movements.balance_after',
                'date' => 'inventory_movements.happened_at',
            ],
            'inventory_movements.happened_at',
            'desc'
        )
            ->orderByDesc('inventory_movements.id')
            ->paginate($this->tablePerPage($request))
            ->withQueryString();
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(InventoryMovement $movement): array
    {
        return [
            'id' => $movement->id,
            'product_name' => $movement->product->name,
            'sku' => $movement->product->sku,
            'warehouse_name' => $movement->warehouse->name,
            'destination_warehouse_name' => $movement->destinationWarehouse?->name,
            'type' => $movement->type,
            'quantity' => (int) $movement->quantity,
            'balance_after' => (int) $movement->balance_after,
            'unit_cost' => $movement->unit_cost,
            'notes' => $movement->notes,
            'happened_at' => $this->isoValue($movement->happened_at),
            'user_name' => $movement->user?->name,
        ];
    }

    private function isoValue(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toISOString();
        }

        return is_string($value) && $value !== '' ? $value : null;
    }

    /**
     * @param  Builder<InventoryMovement>  $query
     */
    private function applyFilters(Builder $query, Request $request): void
    {
        if ($request->filled('product_id')) {
            $query->where('inventory_movements.product_id', (int) $request->input('product_id'));
        }

        if ($request->filled('warehouse_id')) {
            $query->where('inventory_movements.warehouse_id', (int) $request->input('warehouse_id'));
        }

        if ($request->filled('type')) {
            $query->where('inventory_movements.type', (string) $request->input('type'));
        }

        if ($request->filled('from')) {
            $query->whereDate('inventory_movements.happened_at', '>=', $request->input('from'));
        }

        if ($request->filled('to')) {
            $query->whereDate('inventory_movements.happened_at', '<=', $request->input('to'));
        }
    }
}
