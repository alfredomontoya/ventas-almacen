<?php

namespace App\Modules\Purchases\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Catalog\Models\Product;
use App\Modules\Purchases\Http\Requests\PurchaseRequest;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Purchases\Models\PurchaseDetail;
use App\Modules\Purchases\Services\PurchaseConfirmationService;
use App\Modules\Purchases\Services\PurchaseService;
use App\Modules\Suppliers\Models\Supplier;
use App\Modules\Warehouses\Models\Warehouse;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class PurchaseController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Purchase::class);

        return Inertia::render('Purchases/Index', [
            'purchases' => $this->paginate($request),
            'filters' => $this->filters($request),
            'suppliers' => $this->activeOptions(Supplier::query()),
            'warehouses' => $this->activeOptions(Warehouse::query()),
            'products' => $this->productOptions(),
        ]);
    }

    public function show(Purchase $purchase): Response
    {
        $this->authorize('view', $purchase);
        $purchase->load(['supplier', 'warehouse', 'details.product']);

        return Inertia::render('Purchases/Show', [
            'purchase' => $this->serialize($purchase),
        ]);
    }

    public function store(PurchaseRequest $request, PurchaseService $service): RedirectResponse
    {
        $service->create($request->validated(), $request);

        return back()->with('success', 'Compra registrada.');
    }

    public function update(PurchaseRequest $request, Purchase $purchase, PurchaseService $service): RedirectResponse
    {
        $service->update($purchase, $request->validated(), $request);

        return back()->with('success', 'Compra actualizada.');
    }

    public function confirm(
        Request $request,
        Purchase $purchase,
        PurchaseConfirmationService $service
    ): RedirectResponse {
        $this->authorize('confirm', $purchase);
        $service->confirm($purchase, $request);

        return back()->with('success', 'Compra confirmada; inventario actualizado.');
    }

    private function paginate(Request $request): LengthAwarePaginator
    {
        $search = trim((string) $request->input('q', ''));

        $query = Purchase::query()
            ->with(['supplier', 'warehouse', 'details.product'])
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where('number', 'like', "%{$search}%")
                    ->orWhere('invoice_number', 'like', "%{$search}%");
            })
            ->when($request->filled('status'), fn (Builder $query) => $query->where('status', $request->input('status')))
            ->when($request->filled('supplier_id'), fn (Builder $query) => $query->where('supplier_id', (int) $request->input('supplier_id')));

        return $this->applyTableSort(
            $query,
            $request,
            [
                'number' => 'number',
                'date' => 'purchase_date',
                'total' => 'total',
                'status' => 'status',
            ],
            'id',
            'desc'
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Purchase $purchase): array => $this->serialize($purchase));
    }

    /**
     * @return array{q:string,status:?string,supplier_id:?string}
     */
    private function filters(Request $request): array
    {
        return [
            'q' => trim((string) $request->input('q', '')),
            'status' => $request->filled('status') ? (string) $request->input('status') : null,
            'supplier_id' => $request->filled('supplier_id') ? (string) $request->input('supplier_id') : null,
        ];
    }

    /**
     * @return list<array{id:int,name:string}>
     */
    private function activeOptions(Builder $query): array
    {
        return $query->where('active', true)->orderBy('name')->get(['id', 'name'])
            ->map(fn (Model $model): array => [
                'id' => (int) $model->getAttribute('id'),
                'name' => (string) $model->getAttribute('name'),
            ])->all();
    }

    /**
     * @return list<array{id:int,name:string,sku:string,purchase_price:string}>
     */
    private function productOptions(): array
    {
        return Product::query()->where('active', true)->orderBy('name')->get(['id', 'name', 'sku', 'purchase_price'])
            ->map(fn (Product $product): array => [
                'id' => (int) $product->id,
                'name' => $product->name,
                'sku' => $product->sku,
                'purchase_price' => (string) $product->purchase_price,
            ])->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function serialize(Purchase $purchase): array
    {
        return [
            'id' => (int) $purchase->id,
            'number' => $purchase->number,
            'supplier_id' => (int) $purchase->supplier_id,
            'supplier_name' => $purchase->supplier->name,
            'warehouse_id' => (int) $purchase->warehouse_id,
            'warehouse_name' => $purchase->warehouse->name,
            'purchase_date' => $this->dateValue($purchase->purchase_date),
            'invoice_number' => $purchase->invoice_number,
            'subtotal' => (string) $purchase->subtotal,
            'discount' => (string) $purchase->discount,
            'total' => (string) $purchase->total,
            'notes' => $purchase->notes,
            'status' => $purchase->status,
            'confirmed_at' => $this->isoValue($purchase->confirmed_at),
            'details_count' => $purchase->details->count(),
            'details' => $purchase->details->map(fn (PurchaseDetail $detail): array => $this->serializeDetail($detail))->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function serializeDetail(PurchaseDetail $detail): array
    {
        return [
            'id' => (int) $detail->id,
            'product_id' => (int) $detail->product_id,
            'product_name' => $detail->product->name,
            'sku' => $detail->product->sku,
            'quantity' => (int) $detail->quantity,
            'unit_price' => (string) $detail->unit_price,
            'subtotal' => (string) $detail->subtotal,
        ];
    }

    private function dateValue(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toDateString();
        }

        return is_string($value) && $value !== '' ? $value : null;
    }

    private function isoValue(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toISOString();
        }

        return is_string($value) && $value !== '' ? $value : null;
    }
}
