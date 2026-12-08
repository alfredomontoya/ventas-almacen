<?php

namespace App\Modules\Inventory\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Http\Requests\InventoryMovementRequest;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Services\InventoryMovementService;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Http\RedirectResponse;

class InventoryMovementController extends Controller
{
    public function __construct(private readonly InventoryMovementService $movements) {}

    public function adjust(InventoryMovementRequest $request): RedirectResponse
    {
        $this->authorize('adjust', Inventory::class);
        $data = $request->validated();

        $this->movements->adjust(
            Product::query()->findOrFail((int) $data['product_id']),
            Warehouse::query()->findOrFail((int) $data['warehouse_id']),
            (int) $data['quantity'],
            $data['notes'] ?? null,
            $request
        );

        return back()->with('success', 'Ajuste de inventario registrado.');
    }

    public function transfer(InventoryMovementRequest $request): RedirectResponse
    {
        $this->authorize('transfer', Inventory::class);
        $data = $request->validated();

        $this->movements->transfer(
            Product::query()->findOrFail((int) $data['product_id']),
            Warehouse::query()->findOrFail((int) $data['warehouse_id']),
            Warehouse::query()->findOrFail((int) $data['destination_warehouse_id']),
            (int) $data['quantity'],
            $data['notes'] ?? null,
            $request
        );

        return back()->with('success', 'Transferencia registrada.');
    }
}
