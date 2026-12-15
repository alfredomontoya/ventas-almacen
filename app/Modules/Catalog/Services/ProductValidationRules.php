<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Subcategory;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

class ProductValidationRules
{
    /**
     * @return array<string, mixed>
     */
    public function rules(?Product $product = null): array
    {
        return [
            'code' => ['required', 'string', 'max:40', $this->unique('code', $product)],
            'sku' => ['required', 'string', 'max:40', $this->unique('sku', $product)],
            'barcode' => ['nullable', 'string', 'max:60', $this->unique('barcode', $product)],
            'name' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:1000'],
            'category_id' => ['required', 'integer', Rule::exists('categories', 'id')->where('active', true)],
            'subcategory_id' => ['nullable', 'integer', Rule::exists('subcategories', 'id')->where('active', true)],
            'brand_id' => ['nullable', 'integer', Rule::exists('brands', 'id')->where('active', true)],
            'model' => ['nullable', 'string', 'max:100'],
            'measure' => ['nullable', 'string', 'max:40'],
            'type' => ['nullable', 'string', 'max:60'],
            'unit' => ['required', 'string', 'max:20'],
            'purchase_price' => ['required', 'numeric', 'min:0', 'decimal:2'],
            'sale_price' => ['required', 'numeric', 'min:0', 'decimal:2'],
            'minimum_stock' => ['required', 'integer', 'min:0'],
            'width' => ['nullable', 'numeric', 'min:0', 'decimal:2'],
            'profile' => ['nullable', 'numeric', 'min:0', 'decimal:2'],
            'rim_diameter' => ['nullable', 'numeric', 'min:0', 'decimal:2'],
            'load_index' => ['nullable', 'string', 'max:20'],
            'speed_index' => ['nullable', 'string', 'max:20'],
            'construction_type' => ['nullable', 'string', 'max:60'],
            'terrain_type' => ['nullable', 'string', 'max:60'],
            'dot_info' => ['nullable', 'string', 'max:100'],
            'vehicle_types' => ['nullable', 'array'],
            'vehicle_types.*' => ['integer', Rule::exists('vehicle_types', 'id')->where('active', true)],
            'images' => ['nullable', 'array', 'max:5'],
            'images.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'primary_image_index' => ['nullable', 'integer', 'min:0', 'max:4'],
            'image_entries' => ['nullable', 'array'],
            'image_entries.*.id' => ['required', 'integer', 'exists:product_images,id'],
            'image_entries.*.is_primary' => ['boolean'],
            'image_entries.*.sort_order' => ['integer', 'min:0'],
            'image_entries.*.remove' => ['boolean'],
            'active' => ['boolean'],
            'featured' => ['boolean'],
        ];
    }

    public function validateSubcategory(Validator $validator, int $categoryId, ?int $subcategoryId): void
    {
        if ($validator->errors()->hasAny(['category_id', 'subcategory_id']) || $subcategoryId === null) {
            return;
        }

        $belongsToCategory = Subcategory::query()
            ->whereKey($subcategoryId)
            ->where('category_id', $categoryId)
            ->exists();

        if (! $belongsToCategory) {
            $validator->errors()->add('subcategory_id', 'La subcategoría no pertenece a la categoría seleccionada.');
        }
    }

    private function unique(string $column, ?Product $product): Unique
    {
        $rule = Rule::unique('products', $column);

        return $product === null ? $rule : $rule->ignore($product->id);
    }
}
