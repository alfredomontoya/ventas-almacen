<?php

namespace App\Modules\Inventory\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class InventoryMovementRequest extends FormRequest
{
    public function authorize(): bool
    {
        $permission = $this->routeIs('inventory.transfers.store') ? 'inventory.transfer' : 'inventory.adjust';

        return $this->user()?->can($permission) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        if ($this->routeIs('inventory.transfers.store')) {
            return [
                'product_id' => ['required', 'integer', Rule::exists('products', 'id')->where('active', true)],
                'warehouse_id' => ['required', 'integer', Rule::exists('warehouses', 'id')->where('active', true)],
                'destination_warehouse_id' => [
                    'required',
                    'integer',
                    'different:warehouse_id',
                    Rule::exists('warehouses', 'id')->where('active', true),
                ],
                'quantity' => ['required', 'integer', 'min:1'],
                'notes' => ['nullable', 'string', 'max:1000'],
            ];
        }

        return [
            'product_id' => ['required', 'integer', Rule::exists('products', 'id')->where('active', true)],
            'warehouse_id' => ['required', 'integer', Rule::exists('warehouses', 'id')->where('active', true)],
            'quantity' => ['required', 'integer', 'not_in:0'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
