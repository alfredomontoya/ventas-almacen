<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Category;
use Illuminate\Database\Eloquent\Model;

class CategoryRequest extends CatalogFormRequest
{
    /**
     * @return class-string<Category>
     */
    protected function modelClass(): string
    {
        return Category::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return [
            'name' => ['required', 'string', 'max:120', $this->unique('categories', $record)],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'active' => ['boolean'],
        ];
    }
}
