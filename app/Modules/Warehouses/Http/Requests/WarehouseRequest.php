<?php

namespace App\Modules\Warehouses\Http\Requests;

use App\Modules\Audit\Http\Requests\ModuleFormRequest;
use App\Modules\Warehouses\Models\Warehouse;

class WarehouseRequest extends ModuleFormRequest
{
    /**
     * @return class-string<Warehouse>
     */
    protected function modelClass(): string
    {
        return Warehouse::class;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $record = $this->record();

        return [
            'code' => ['required', 'string', 'max:20', $this->unique('warehouses', $record, 'code')],
            'name' => ['required', 'string', 'max:120', $this->unique('warehouses', $record)],
            'address' => ['nullable', 'string', 'max:1000'],
            'is_default' => ['boolean'],
            'active' => ['boolean'],
        ];
    }
}
