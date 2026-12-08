<?php

namespace App\Modules\Customers\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Audit\Services\AuditedRecordService;
use App\Modules\Customers\Http\Requests\CustomerRequest;
use App\Modules\Customers\Models\Customer;
use App\Modules\Customers\Services\CustomerPhotoService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Customer::class);
        $search = trim((string) $request->input('q', ''));

        $customers = $this->applyTableSort(
            Customer::query()
                ->when($search !== '', function (Builder $query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('document_number', 'like', "%{$search}%")
                        ->orWhere('nit', 'like', "%{$search}%");
                })
                ->when($request->filled('active'), fn (Builder $query) => $query->where(
                    'active',
                    filter_var($request->input('active'), FILTER_VALIDATE_BOOLEAN)
                )),
            $request,
            [
                'name' => 'name',
                'document' => 'document_number',
                'nit' => 'nit',
                'phone' => 'phone',
                'active' => 'active',
            ]
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Customer $customer): array => $this->serialize($customer));

        return Inertia::render('Customers/Index', [
            'customers' => $customers,
            'filters' => $this->filters($request),
        ]);
    }

    public function store(CustomerRequest $request, AuditedRecordService $records, CustomerPhotoService $photos): RedirectResponse
    {
        $data = $request->validated();
        $data['photo_path'] = $this->storePhoto($request, $photos);
        unset($data['photo']);
        $records->create(Customer::class, $data, 'customers', $request);

        return back()->with('success', 'Cliente creado.');
    }

    public function update(
        CustomerRequest $request,
        Customer $customer,
        AuditedRecordService $records,
        CustomerPhotoService $photos
    ): RedirectResponse {
        $oldPath = $customer->photo_path;
        $data = $request->validated();
        unset($data['photo']);

        $file = $request->file('photo');
        if ($file !== null) {
            $data['photo_path'] = $photos->store($file);
        }

        $records->update($customer, $data, 'customers', $request, array_keys($data));
        $customer->refresh();

        if ($oldPath !== null && $customer->photo_path !== $oldPath) {
            $photos->delete($oldPath);
        }

        return back()->with('success', 'Cliente actualizado.');
    }

    public function toggle(Request $request, Customer $customer, AuditedRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $customer);
        $records->toggle($customer, 'customers', $request);

        return back()->with('success', 'Estado del cliente actualizado.');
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

    private function storePhoto(Request $request, CustomerPhotoService $photos): ?string
    {
        $file = $request->file('photo');

        return $file === null ? null : $photos->store($file);
    }

    /**
     * @return array<string, mixed>
     */
    private function serialize(Customer $customer): array
    {
        return [
            'id' => $customer->id,
            'name' => $customer->name,
            'document_type' => $customer->document_type,
            'document_number' => $customer->document_number,
            'nit' => $customer->nit,
            'business_name' => $customer->business_name,
            'address' => $customer->address,
            'phone' => $customer->phone,
            'email' => $customer->email,
            'photo_url' => app(CustomerPhotoService::class)->url($customer->photo_path),
            'notes' => $customer->notes,
            'active' => $customer->active,
        ];
    }
}
