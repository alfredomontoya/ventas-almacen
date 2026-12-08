<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Services\ProductValidationRules;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Database\Eloquent\Model;

class ProductRequest extends CatalogFormRequest
{
    public function __construct(private readonly ProductValidationRules $validationRules) {}

    /**
     * @return class-string<Product>
     */
    protected function modelClass(): string
    {
        return Product::class;
    }

    /**
     * @return array<string, mixed>
     */
    protected function catalogRules(?Model $record): array
    {
        return $this->validationRules->rules($record instanceof Product ? $record : null);
    }

    /**
     * @return list<callable(Validator):void>
     */
    public function after(): array
    {
        return [function (Validator $validator): void {
            $subcategoryId = $this->input('subcategory_id');

            $this->validationRules->validateSubcategory(
                $validator,
                (int) $this->input('category_id'),
                $subcategoryId === null || $subcategoryId === '' ? null : (int) $subcategoryId
            );
        }];
    }
}
