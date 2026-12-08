<?php

namespace App\Modules\Inventory\Services;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Modules\Inventory\Models\Inventory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

class InventoryQueryService
{
    use HandlesTableQuery;

    public function paginate(Request $request): LengthAwarePaginator
    {
        $query = Inventory::query()
            ->join('products', 'products.id', '=', 'inventory.product_id')
            ->select('inventory.*')
            ->with(['product', 'warehouse']);

        $search = trim((string) $request->input('q', ''));
        if ($search !== '') {
            $query->where(function (Builder $builder) use ($search): void {
                $builder->where('products.name', 'like', "%{$search}%")
                    ->orWhere('products.sku', 'like', "%{$search}%");
            });
        }

        if ($request->filled('warehouse_id')) {
            $query->where('inventory.warehouse_id', (int) $request->input('warehouse_id'));
        }

        if (filter_var($request->input('low_stock'), FILTER_VALIDATE_BOOLEAN)) {
            $query->whereColumn('inventory.quantity', '<=', 'products.minimum_stock');
        }

        return $this->applyTableSort(
            $query,
            $request,
            [
                'product' => 'products.name',
                'sku' => 'products.sku',
                'warehouse' => 'inventory.warehouse_id',
                'quantity' => 'inventory.quantity',
                'minimum' => 'products.minimum_stock',
            ],
            'products.name',
            'asc'
        )->paginate($this->tablePerPage($request))->withQueryString();
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(Inventory $inventory): array
    {
        return [
            'id' => $inventory->id,
            'product_id' => $inventory->product_id,
            'product_name' => $inventory->product->name,
            'sku' => $inventory->product->sku,
            'warehouse_id' => $inventory->warehouse_id,
            'warehouse_name' => $inventory->warehouse->name,
            'quantity' => (int) $inventory->quantity,
            'minimum_stock' => (int) $inventory->product->minimum_stock,
        ];
    }
}
