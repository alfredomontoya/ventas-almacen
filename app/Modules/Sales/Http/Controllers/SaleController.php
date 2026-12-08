<?php

namespace App\Modules\Sales\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Sales\Http\Requests\SaleRequest;
use App\Modules\Sales\Models\Sale;
use App\Modules\Sales\Services\SaleCatalogService;
use App\Modules\Sales\Services\SalePresenter;
use App\Modules\Sales\Services\SaleService;
use App\Modules\Settings\Services\CompanySettingsService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class SaleController extends Controller
{
    use HandlesTableQuery;

    public function __construct(private readonly SalePresenter $presenter) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Sale::class);

        return Inertia::render('Sales/Index', [
            'sales' => $this->paginate($request),
            'filters' => $this->filters($request),
        ]);
    }

    public function pos(SaleCatalogService $catalog, CompanySettingsService $settings): Response
    {
        $this->authorize('create', Sale::class);
        $company = $settings->get();

        return Inertia::render('Sales/Pos', [
            'customers' => $catalog->customers(),
            'warehouses' => $catalog->warehouses(),
            'products' => $catalog->products(),
            'combos' => $catalog->combos(),
            'services' => $catalog->services(),
            'qr' => [
                'image_url' => $settings->url($company->qr_image_path),
                'reference' => $company->qr_reference,
            ],
            'creditDefaults' => [
                'interest_rate' => (string) $company->interest_rate,
                'frequency' => $company->credit_frequency,
            ],
        ]);
    }

    public function store(SaleRequest $request, SaleService $service): RedirectResponse
    {
        $sale = $service->create($request->validated(), $request);

        return redirect()->route('sales.receipt', $sale)->with('success', 'Venta registrada.');
    }

    public function show(Sale $sale): Response
    {
        $this->authorize('view', $sale);

        return Inertia::render('Sales/Show', [
            'sale' => $this->presenter->full($this->loadSale($sale)),
        ]);
    }

    public function receipt(Sale $sale, CompanySettingsService $settings): Response
    {
        $this->authorize('view', $sale);
        $company = $settings->get();

        return Inertia::render('Sales/Receipt', [
            'sale' => $this->presenter->full($this->loadSale($sale)),
            'company' => [
                'name' => $company->company_name,
                'nit' => $company->nit,
                'address' => $company->address,
                'phone' => $company->phone,
                'footer' => $company->receipt_footer,
            ],
        ]);
    }

    public function cancel(Request $request, Sale $sale, SaleService $service): RedirectResponse
    {
        $this->authorize('cancel', $sale);
        $service->cancel($sale, $request);

        return back()->with('success', 'Venta anulada y stock restituido.');
    }

    private function paginate(Request $request): LengthAwarePaginator
    {
        $search = trim((string) $request->input('q', ''));

        $query = Sale::query()
            ->with(['customer', 'warehouse', 'user', 'details', 'payments', 'credit'])
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $builder) use ($search): void {
                    $builder->where('number', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn (Builder $customer) => $customer->where('name', 'like', "%{$search}%"));
                });
            })
            ->when($request->filled('status'), fn (Builder $query) => $query->where('status', $request->input('status')))
            ->when($request->filled('payment_type'), fn (Builder $query) => $query->where('payment_type', $request->input('payment_type')))
            ->when($request->filled('from'), fn (Builder $query) => $query->whereDate('sale_date', '>=', $request->input('from')))
            ->when($request->filled('to'), fn (Builder $query) => $query->whereDate('sale_date', '<=', $request->input('to')));

        return $this->applyTableSort(
            $query,
            $request,
            [
                'number' => 'number',
                'date' => 'sale_date',
                'total' => 'total',
                'payment' => 'payment_type',
                'status' => 'status',
            ],
            'id',
            'desc'
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Sale $sale): array => $this->presenter->row($sale));
    }

    /**
     * @return array<string, string|null>
     */
    private function filters(Request $request): array
    {
        return [
            'q' => trim((string) $request->input('q', '')),
            'status' => $request->filled('status') ? (string) $request->input('status') : null,
            'payment_type' => $request->filled('payment_type') ? (string) $request->input('payment_type') : null,
            'from' => $request->filled('from') ? (string) $request->input('from') : null,
            'to' => $request->filled('to') ? (string) $request->input('to') : null,
        ];
    }

    private function loadSale(Sale $sale): Sale
    {
        $sale->load(['customer', 'warehouse', 'user', 'details', 'payments', 'credit']);

        return $sale;
    }
}
