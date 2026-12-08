<?php

namespace App\Modules\Warehouses\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Warehouses\Http\Requests\WarehouseRequest;
use App\Modules\Warehouses\Models\Warehouse;
use App\Modules\Warehouses\Services\WarehouseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WarehouseController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Warehouse::class);
        $search = trim((string) $request->input('q', ''));

        $warehouses = $this->applyTableSort(
            Warehouse::query()
                ->when($search !== '', function (Builder $query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%");
                })
                ->when($request->filled('active'), fn (Builder $query) => $query->where(
                    'active',
                    filter_var($request->input('active'), FILTER_VALIDATE_BOOLEAN)
                )),
            $request,
            [
                'name' => 'name',
                'code' => 'code',
                'default' => 'is_default',
                'active' => 'active',
            ],
            'name',
            'asc'
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Warehouse $warehouse): array => $this->serialize($warehouse));

        return Inertia::render('Warehouses/Index', [
            'warehouses' => $warehouses,
            'filters' => $this->filters($request),
        ]);
    }

    public function store(WarehouseRequest $request, WarehouseService $service): RedirectResponse
    {
        $service->create($request->validated(), $request);

        return back()->with('success', 'Almacén creado.');
    }

    public function update(WarehouseRequest $request, Warehouse $warehouse, WarehouseService $service): RedirectResponse
    {
        $service->update($warehouse, $request->validated(), $request);

        return back()->with('success', 'Almacén actualizado.');
    }

    public function toggle(Request $request, Warehouse $warehouse, WarehouseService $service): RedirectResponse
    {
        $this->authorize('toggle', $warehouse);
        $service->toggle($warehouse, $request);

        return back()->with('success', 'Estado del almacén actualizado.');
    }

    /**
     * @return array{q:string,active:?string}
     */
    private function filters(Request $request): array
    {
        $active = $request->input('active');

        return [
            'q' => trim((string) $request->input('q', '')),
            'active' => is_string($active) || is_int($active) ? (string) $active : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function serialize(Warehouse $warehouse): array
    {
        return [
            'id' => $warehouse->id,
            'code' => $warehouse->code,
            'name' => $warehouse->name,
            'address' => $warehouse->address,
            'is_default' => $warehouse->is_default,
            'active' => $warehouse->active,
        ];
    }
}
