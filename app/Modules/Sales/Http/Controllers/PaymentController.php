<?php

namespace App\Modules\Sales\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Services\PaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function confirm(Request $request, Payment $payment, PaymentService $service): RedirectResponse
    {
        $this->authorize('confirm', $payment);
        $service->confirm($payment, $request);

        return back()->with('success', 'Pago confirmado.');
    }

    public function reverse(Request $request, Payment $payment, PaymentService $service): RedirectResponse
    {
        $this->authorize('reverse', $payment);
        $service->reverse($payment, $request);

        return back()->with('success', 'Pago reversado.');
    }
}
