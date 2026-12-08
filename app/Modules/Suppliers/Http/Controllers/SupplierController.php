<?php

namespace App\Modules\Suppliers\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Audit\Services\AuditedRecordService;
use App\Modules\Suppliers\Http\Requests\SupplierRequest;
use App\Modules\Suppliers\Models\Supplier;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SupplierController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Supplier::class);
        $search = trim((string) $request->input('q', ''));

        $suppliers = $this->applyTableSort(
            Supplier::query()
                ->when($search !== '', function (Builder $query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('nit', 'like', "%{$search}%")
                        ->orWhere('contact_person', 'like', "%{$search}%");
                })
                ->when($request->filled('active'), fn (Builder $query) => $query->where(
                    'active',
                    filter_var($request->input('active'), FILTER_VALIDATE_BOOLEAN)
                )),
            $request,
            [
                'name' => 'name',
                'nit' => 'nit',
                'contact' => 'contact_person',
                'phone' => 'phone',
                'active' => 'active',
            ]
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Supplier $supplier): array => $this->serialize($supplier));

        return Inertia::render('Suppliers/Index', [
            'suppliers' => $suppliers,
            'filters' => $this->filters($request),
        ]);
    }

    public function store(SupplierRequest $request, AuditedRecordService $records): RedirectResponse
    {
        $records->create(Supplier::class, $request->validated(), 'suppliers', $request);

        return back()->with('success', 'Proveedor creado.');
    }

    public function update(SupplierRequest $request, Supplier $supplier, AuditedRecordService $records): RedirectResponse
    {
        $data = $request->validated();
        $records->update($supplier, $data, 'suppliers', $request, array_keys($data));

        return back()->with('success', 'Proveedor actualizado.');
    }

    public function toggle(Request $request, Supplier $supplier, AuditedRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $supplier);
        $records->toggle($supplier, 'suppliers', $request);

        return back()->with('success', 'Estado del proveedor actualizado.');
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
    private function serialize(Supplier $supplier): array
    {
        return [
            'id' => $supplier->id,
            'name' => $supplier->name,
            'nit' => $supplier->nit,
            'address' => $supplier->address,
            'phone' => $supplier->phone,
            'email' => $supplier->email,
            'contact_person' => $supplier->contact_person,
            'notes' => $supplier->notes,
            'active' => $supplier->active,
        ];
    }
}
