<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Combo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class ComboRequest extends CatalogFormRequest
{
    /**
     * @return class-string<Combo>
     */
    protected function modelClass(): string
    {
        return Combo::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return [
            'name' => ['required', 'string', 'max:150', $this->unique('combos', $record)],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'price' => ['required', 'numeric', 'min:0', 'decimal:2'],
            'active' => ['boolean'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', Rule::exists('products', 'id')->where('active', true)],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:999'],
        ];
    }
}
