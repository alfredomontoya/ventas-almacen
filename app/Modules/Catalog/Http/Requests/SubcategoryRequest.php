<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Subcategory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Query\Builder;
use Illuminate\Validation\Rule;

class SubcategoryRequest extends CatalogFormRequest
{
    /**
     * @return class-string<Subcategory>
     */
    protected function modelClass(): string
    {
        return Subcategory::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        $nameRule = Rule::unique('subcategories', 'name')
            ->where(fn (Builder $query): Builder => $query->where('category_id', $this->input('category_id')));

        return [
            'category_id' => ['required', 'integer', Rule::exists('categories', 'id')->where('active', true)],
            'name' => ['required', 'string', 'max:120', $record === null ? $nameRule : $nameRule->ignore($record->getKey())],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'active' => ['boolean'],
        ];
    }
}
