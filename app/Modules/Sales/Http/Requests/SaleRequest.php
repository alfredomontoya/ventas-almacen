<?php

namespace App\Modules\Sales\Http\Requests;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Service;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;

class SaleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('sales.create') ?? false;
    }

    protected function prepareForValidation(): void
    {
        if (! $this->has('payment_type')) {
            $this->merge(['payment_type' => 'cash']);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'customer_id' => ['nullable', 'integer', Rule::exists('customers', 'id')->where('active', true)],
            'warehouse_id' => ['required', 'integer', Rule::exists('warehouses', 'id')->where('active', true)],
            'sale_date' => ['required', 'date'],
            'payment_type' => ['required', Rule::in(['cash', 'credit'])],
            'discount' => ['nullable', 'numeric', 'min:0'],
            'amount_tendered' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'credit' => ['nullable', 'array', 'required_if:payment_type,credit'],
            'credit.down_payment' => ['required_if:payment_type,credit', 'numeric', 'min:0'],
            'credit.installments_count' => ['required_if:payment_type,credit', 'integer', 'min:1', 'max:120'],
            'credit.first_due_date' => ['required_if:payment_type,credit', 'date'],
            'credit.frequency' => ['required_if:payment_type,credit', Rule::in(['monthly', 'biweekly'])],
            'credit.interest_rate' => ['required_if:payment_type,credit', 'numeric', 'min:0', 'max:100'],
            'credit.notes' => ['nullable', 'string', 'max:1000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.item_type' => ['required', Rule::in(['product', 'combo', 'service'])],
            'items.*.item_id' => ['required', 'integer', 'min:1'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'items.*.discount' => ['nullable', 'numeric', 'min:0'],
            'payments' => ['present', 'array'],
            'payments.*.method' => ['required', Rule::in(['cash', 'qr'])],
            'payments.*.amount' => ['required', 'numeric', 'min:0'],
            'payments.*.reference' => ['nullable', 'string', 'max:120'],
            'payments.*.notes' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $items = collect($this->input('items', []));
            $this->validateItems($validator, $items);
            $total = $this->total($validator, $items);
            $this->validateCredit($validator, $total);
            $this->validatePayments($validator, $total);
        });
    }

    /**
     * @param  Collection<int, mixed>  $items
     */
    private function validateItems(Validator $validator, $items): void
    {
        $seen = [];

        foreach ($items as $index => $item) {
            $type = (string) ($item['item_type'] ?? '');
            $id = (int) ($item['item_id'] ?? 0);
            if (! $this->itemExists($type, $id)) {
                $validator->errors()->add("items.{$index}.item_id", 'El ítem seleccionado no existe o está inactivo.');
            }

            $key = "{$type}:{$id}";
            if (isset($seen[$key])) {
                $validator->errors()->add('items', 'No se pueden repetir ítems en la venta.');
            }
            $seen[$key] = true;
        }
    }

    private function itemExists(string $type, int $id): bool
    {
        return match ($type) {
            'product' => Product::query()->whereKey($id)->where('active', true)->exists(),
            'combo' => Combo::query()->whereKey($id)->where('active', true)->exists(),
            'service' => Service::query()->whereKey($id)->where('active', true)->exists(),
            default => false,
        };
    }

    /**
     * @param  Collection<int, mixed>  $items
     */
    private function total(Validator $validator, $items): float
    {
        $subtotal = 0.0;

        foreach ($items as $item) {
            $type = (string) ($item['item_type'] ?? '');
            $id = (int) ($item['item_id'] ?? 0);
            $price = $this->itemPrice($type, $id);
            $line = ((int) ($item['quantity'] ?? 0) * $price) - (float) ($item['discount'] ?? 0);
            if ($line < 0) {
                $validator->errors()->add('items', 'El descuento de una línea no puede superar su importe.');
            }
            $subtotal += max(0, $line);
        }

        $total = round($subtotal - (float) $this->input('discount', 0), 2);
        if ($total < 0) {
            $validator->errors()->add('discount', 'El descuento no puede superar el subtotal.');
        }

        return max(0, $total);
    }

    private function itemPrice(string $type, int $id): float
    {
        $model = match ($type) {
            'product' => Product::query()->find($id),
            'combo' => Combo::query()->find($id),
            'service' => Service::query()->find($id),
            default => null,
        };

        return $model === null ? 0.0 : (float) ($type === 'product' ? $model->sale_price : $model->price);
    }

    private function validateCredit(Validator $validator, float $total): void
    {
        if ($this->input('payment_type') !== 'credit') {
            return;
        }

        if (blank($this->input('customer_id'))) {
            $validator->errors()->add('customer_id', 'Selecciona un cliente para la venta a crédito.');
        }

        $downPayment = round((float) $this->input('credit.down_payment', 0), 2);
        if ($downPayment >= $total) {
            $validator->errors()->add('credit.down_payment', 'La cuota inicial debe ser menor al total de la venta.');
        }

        $firstDueDate = (string) $this->input('credit.first_due_date', '');
        $saleDate = (string) $this->input('sale_date', '');
        if ($firstDueDate !== '' && $saleDate !== '' && $firstDueDate < $saleDate) {
            $validator->errors()->add('credit.first_due_date', 'La primera cuota no puede vencer antes de la venta.');
        }
    }

    private function validatePayments(Validator $validator, float $total): void
    {
        $expected = $this->input('payment_type') === 'credit'
            ? round((float) $this->input('credit.down_payment', 0), 2)
            : $total;
        $payments = collect($this->input('payments', []));
        $sum = round((float) $payments->sum(fn (array $payment): float => (float) ($payment['amount'] ?? 0)), 2);

        if ($expected > 0 && $payments->isEmpty()) {
            $validator->errors()->add('payments', 'Debe registrar al menos un pago.');
        }

        if ($payments->isNotEmpty() && abs($sum - $expected) >= 0.01) {
            $validator->errors()->add('payments', 'La suma de los pagos debe ser igual al importe a pagar.');
        }

        $cash = 0.0;
        foreach ($payments as $index => $payment) {
            $method = (string) ($payment['method'] ?? '');
            if ($method === 'qr' && blank($payment['reference'] ?? null)) {
                $validator->errors()->add("payments.{$index}.reference", 'La referencia es obligatoria para pagos QR.');
            }
            if ($method === 'cash') {
                $cash += (float) ($payment['amount'] ?? 0);
            }
        }

        if ($cash > 0 && (float) $this->input('amount_tendered', $cash) < $cash) {
            $validator->errors()->add('amount_tendered', 'El importe recibido no cubre la parte en efectivo.');
        }
    }
}
