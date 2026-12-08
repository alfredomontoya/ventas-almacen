<?php

namespace App\Modules\Suppliers\Http\Requests;

use App\Modules\Audit\Http\Requests\ModuleFormRequest;
use App\Modules\Suppliers\Models\Supplier;

class SupplierRequest extends ModuleFormRequest
{
    /**
     * @return class-string<Supplier>
     */
    protected function modelClass(): string
    {
        return Supplier::class;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $record = $this->record();

        return [
            'name' => ['required', 'string', 'max:180'],
            'nit' => ['required', 'string', 'max:40', $this->unique('suppliers', $record, 'nit')],
            'address' => ['nullable', 'string', 'max:1000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:120'],
            'contact_person' => ['nullable', 'string', 'max:120'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'active' => ['boolean'],
        ];
    }
}
