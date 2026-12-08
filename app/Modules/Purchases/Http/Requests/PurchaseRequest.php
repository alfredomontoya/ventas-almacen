<?php

namespace App\Modules\Purchases\Http\Requests;

use App\Modules\Audit\Http\Requests\ModuleFormRequest;
use App\Modules\Purchases\Models\Purchase;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Validation\Rule;

class PurchaseRequest extends ModuleFormRequest
{
    /**
     * @return class-string<Purchase>
     */
    protected function modelClass(): string
    {
        return Purchase::class;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'supplier_id' => ['required', 'integer', Rule::exists('suppliers', 'id')->where('active', true)],
            'warehouse_id' => ['required', 'integer', Rule::exists('warehouses', 'id')->where('active', true)],
            'purchase_date' => ['required', 'date'],
            'invoice_number' => ['nullable', 'string', 'max:60'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'discount' => ['nullable', 'numeric', 'min:0'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', Rule::exists('products', 'id')->where('active', true)],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'items.*.unit_price' => ['required', 'numeric', 'min:0'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $items = collect($this->input('items', []));
            $ids = $items->pluck('product_id')->filter();

            if ($ids->count() !== $ids->unique()->count()) {
                $validator->errors()->add('items', 'No se pueden repetir productos en la compra.');
            }

            $subtotal = $items->sum(fn (array $item): float => (int) ($item['quantity'] ?? 0) * (float) ($item['unit_price'] ?? 0));
            if ((float) $this->input('discount', 0) > $subtotal) {
                $validator->errors()->add('discount', 'El descuento no puede superar el subtotal.');
            }
        });
    }
}
