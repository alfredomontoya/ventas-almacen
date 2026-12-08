<?php

namespace App\Modules\Credits\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Services\CreditAlertService;
use App\Modules\Credits\Services\CreditPresenter;
use App\Modules\Credits\Services\CreditQueryService;
use App\Modules\Credits\Services\CreditReportService;
use App\Modules\Settings\Services\CompanySettingsService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CreditController extends Controller
{
    public function index(Request $request, CreditQueryService $query, CreditAlertService $alerts): Response
    {
        $this->authorize('viewAny', Credit::class);

        return Inertia::render('Credits/Index', [
            'credits' => $query->paginate($request),
            'filters' => $query->filters($request),
            'alerts' => $alerts->summary(),
        ]);
    }

    public function report(Request $request, CreditQueryService $query, CreditReportService $report): Response
    {
        $this->authorize('report', Credit::class);

        return Inertia::render('Credits/Report', [
            'credits' => $query->paginate($request),
            'filters' => $query->filters($request),
            'totals' => $report->totals($request),
        ]);
    }

    public function show(Credit $credit, CreditPresenter $presenter): Response
    {
        $this->authorize('view', $credit);
        $credit->load(['customer', 'sale', 'user', 'annuller', 'installments', 'payments.user']);

        return Inertia::render('Credits/Show', [
            'credit' => $presenter->full($credit),
        ]);
    }

    public function print(Credit $credit, CreditPresenter $presenter, CompanySettingsService $settings): Response
    {
        $this->authorize('view', $credit);
        $credit->load(['customer', 'sale', 'user', 'annuller', 'installments', 'payments.user']);
        $company = $settings->get();

        return Inertia::render('Credits/Print', [
            'credit' => $presenter->full($credit),
            'company' => [
                'name' => $company->company_name,
                'nit' => $company->nit,
                'address' => $company->address,
                'phone' => $company->phone,
            ],
        ]);
    }
}
