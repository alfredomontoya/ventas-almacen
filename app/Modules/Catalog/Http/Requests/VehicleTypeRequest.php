<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\VehicleType;
use Illuminate\Database\Eloquent\Model;

class VehicleTypeRequest extends CatalogFormRequest
{
    /**
     * @return class-string<VehicleType>
     */
    protected function modelClass(): string
    {
        return VehicleType::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return [
            'name' => ['required', 'string', 'max:120', $this->unique('vehicle_types', $record)],
            'description' => ['nullable', 'string', 'max:1000'],
            'active' => ['boolean'],
        ];
    }
}
