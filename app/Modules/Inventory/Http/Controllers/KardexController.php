<?php

namespace App\Modules\Inventory\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Inventory\Services\KardexService;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KardexController extends Controller
{
    public function __construct(private readonly KardexService $kardex) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', InventoryMovement::class);

        return Inertia::render('Kardex/Index', [
            'movements' => $this->kardex->paginate($request)
                ->through(fn (InventoryMovement $movement): array => $this->kardex->serialize($movement)),
            'filters' => $this->filters($request),
            'products' => $this->options(Product::query()),
            'warehouses' => $this->options(Warehouse::query()),
        ]);
    }

    /**
     * @return array<string, string|null>
     */
    private function filters(Request $request): array
    {
        return [
            'product_id' => $request->filled('product_id') ? (string) $request->input('product_id') : null,
            'warehouse_id' => $request->filled('warehouse_id') ? (string) $request->input('warehouse_id') : null,
            'type' => $request->filled('type') ? (string) $request->input('type') : null,
            'from' => $request->filled('from') ? (string) $request->input('from') : null,
            'to' => $request->filled('to') ? (string) $request->input('to') : null,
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
