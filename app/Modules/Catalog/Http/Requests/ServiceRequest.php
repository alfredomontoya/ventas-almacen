<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Service;
use Illuminate\Database\Eloquent\Model;

class ServiceRequest extends CatalogFormRequest
{
    /**
     * @return class-string<Service>
     */
    protected function modelClass(): string
    {
        return Service::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return [
            'name' => ['required', 'string', 'max:150', $this->unique('services', $record)],
            'description' => ['nullable', 'string', 'max:1000'],
            'price' => ['required', 'numeric', 'min:0', 'decimal:2'],
            'duration_minutes' => ['nullable', 'integer', 'min:1', 'max:10000'],
            'active' => ['boolean'],
            'featured' => ['boolean'],
        ];
    }
}
