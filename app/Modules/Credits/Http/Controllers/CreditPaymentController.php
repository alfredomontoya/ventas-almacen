<?php

namespace App\Modules\Credits\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Credits\Http\Requests\CreditPaymentRequest;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Credits\Services\CreditPaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CreditPaymentController extends Controller
{
    public function store(
        CreditPaymentRequest $request,
        Credit $credit,
        CreditPaymentService $service,
    ): RedirectResponse {
        $this->authorize('pay', $credit);
        $service->register($credit, $request->validated(), $request);

        return back()->with('success', 'Pago de crédito registrado.');
    }

    public function confirm(
        Request $request,
        CreditPayment $payment,
        CreditPaymentService $service,
    ): RedirectResponse {
        $this->authorize('confirm', $payment);
        $service->confirm($payment, $request);

        return back()->with('success', 'Pago de crédito confirmado.');
    }

    public function reverse(
        Request $request,
        CreditPayment $payment,
        CreditPaymentService $service,
    ): RedirectResponse {
        $this->authorize('reverse', $payment);
        $service->reverse($payment, $request);

        return back()->with('success', 'Pago de crédito reversado.');
    }
}
