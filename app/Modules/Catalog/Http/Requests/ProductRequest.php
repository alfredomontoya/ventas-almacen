<?php

namespace App\Modules\Catalog\Http\Requests;

use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Services\ProductCodeService;
use App\Modules\Catalog\Services\ProductValidationRules;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Database\Eloquent\Model;

class ProductRequest extends CatalogFormRequest
{
    public function __construct(
        private readonly ProductValidationRules $validationRules,
        private readonly ProductCodeService $productCodes,
    ) {}

    protected function prepareForValidation(): void
    {
        parent::prepareForValidation();

        $categoryId = $this->integer('category_id');
        $brandId = $this->filled('brand_id') ? $this->integer('brand_id') : null;
        $code = trim((string) $this->input('code', ''));
        $sku = trim((string) $this->input('sku', ''));
        $product = $this->route('product');

        if ($categoryId > 0 && ($code === '' || $sku === '')) {
            $generated = $this->productCodes->generate($categoryId, $brandId, $product?->id);
            $code = $code !== '' ? $code : $generated['code'];
            $sku = $sku !== '' ? $sku : $generated['sku'];
        }

        $this->merge([
            'code' => $code,
            'sku' => $sku,
            'name' => trim((string) $this->input('name', '')),
        ]);
    }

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

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'nombre',
            'code' => 'código interno',
            'sku' => 'SKU',
            'barcode' => 'código de barras',
            'description' => 'descripción',
            'category_id' => 'categoría',
            'subcategory_id' => 'subcategoría',
            'brand_id' => 'marca',
            'model' => 'modelo',
            'measure' => 'medida',
            'type' => 'tipo',
            'unit' => 'unidad',
            'purchase_price' => 'precio de compra',
            'sale_price' => 'precio de venta',
            'minimum_stock' => 'stock mínimo',
            'width' => 'ancho',
            'profile' => 'perfil',
            'rim_diameter' => 'diámetro de aro',
            'load_index' => 'índice de carga',
            'speed_index' => 'índice de velocidad',
            'construction_type' => 'construcción',
            'terrain_type' => 'terreno',
            'dot_info' => 'información DOT',
            'active' => 'activo',
            'featured' => 'destacado',
            'vehicle_types' => 'tipos de vehículo',
            'images' => 'imágenes',
            'image_entries' => 'imágenes',
            'primary_image_index' => 'imagen principal',
        ];
    }
}
