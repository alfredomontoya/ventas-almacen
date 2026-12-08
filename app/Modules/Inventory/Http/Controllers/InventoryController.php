<?php

namespace App\Modules\Inventory\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Services\InventoryQueryService;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    public function __construct(private readonly InventoryQueryService $query) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Inventory::class);

        return Inertia::render('Inventory/Index', [
            'inventory' => $this->query->paginate($request)
                ->through(fn (Inventory $row): array => $this->query->serialize($row)),
            'filters' => $this->filters($request),
            'warehouses' => $this->options(Warehouse::query()),
            'products' => $this->options(Product::query()),
        ]);
    }

    /**
     * @return array{q:string,warehouse_id:?string,low_stock:?string}
     */
    private function filters(Request $request): array
    {
        return [
            'q' => trim((string) $request->input('q', '')),
            'warehouse_id' => $request->filled('warehouse_id') ? (string) $request->input('warehouse_id') : null,
            'low_stock' => $request->filled('low_stock') ? (string) $request->input('low_stock') : null,
        ];
    }

    /**
     * @return list<array{id:int,name:string}>
     */
    private function options(Builder $query): array
    {
        return $query->where('active', true)->orderBy('name')->get(['id', 'name'])
            ->map(fn (Model $model): array => [
                'id' => (int) $model->getAttribute('id'),
                'name' => (string) $model->getAttribute('name'),
            ])->all();
    }
}
