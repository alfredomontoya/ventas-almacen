<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Brand;
use Illuminate\Database\Eloquent\Model;

class BrandRequest extends CatalogFormRequest
{
    /**
     * @return class-string<Brand>
     */
    protected function modelClass(): string
    {
        return Brand::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return [
            'name' => ['required', 'string', 'max:120', $this->unique('brands', $record)],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'active' => ['boolean'],
        ];
    }
}
