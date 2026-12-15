<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\ProductRequest;
use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\ProductImage;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Models\VehicleType;
use App\Modules\Catalog\Services\CatalogRecordService;
use App\Modules\Catalog\Services\ProductImageService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Product::class);

        return Inertia::render('Catalog/Products/Index', $this->pageData(
            'products',
            $this->paginate(
                $request,
                ['code', 'sku', 'name', 'measure'],
                [
                    'name' => 'name',
                    'code' => 'code',
                    'sku' => 'sku',
                    'category' => 'category_id',
                    'sale_price' => 'sale_price',
                    'minimum_stock' => 'minimum_stock',
                    'active' => 'active',
                ],
                ['category', 'subcategory', 'brand', 'images', 'vehicleTypes'],
                'category_id'
            ),
            $request,
            [],
            $this->options()
        ));
    }

    public function create(): Response
    {
        $this->authorize('create', Product::class);

        return Inertia::render('Catalog/Products/Create', $this->options());
    }

    public function show(Product $product): Response
    {
        $this->authorize('view', $product);
        $product->loadMissing(['category', 'subcategory', 'brand', 'images', 'vehicleTypes']);

        return Inertia::render('Catalog/Products/Show', [
            'product' => $this->serialize($product),
        ]);
    }

    public function edit(Product $product): Response
    {
        $this->authorize('update', $product);
        $product->loadMissing(['category', 'subcategory', 'brand', 'images', 'vehicleTypes']);

        return Inertia::render('Catalog/Products/Edit', [
            'product' => $this->serialize($product),
            ...$this->options(),
        ]);
    }

    public function store(ProductRequest $request, CatalogRecordService $records, ProductImageService $productImages): RedirectResponse
    {
        $data = $request->validated();
        $vehicleTypeIds = $data['vehicle_types'] ?? [];
        $files = $this->uploadedImages($request);
        $primaryIndex = $this->primaryImageIndex($request);
        unset($data['vehicle_types'], $data['images'], $data['image_entries'], $data['primary_image_index']);

        $product = null;

        DB::transaction(function () use ($data, $files, $primaryIndex, $productImages, $records, $request, $vehicleTypeIds, &$product): void {
            $product = $records->create(Product::class, $data, $this->module(), $request);
            $product->vehicleTypes()->sync($vehicleTypeIds);
            $productImages->add($product, $files, $primaryIndex);
        });

        return $this->showRedirect($product, $request, 'Producto creado.');
    }

    public function update(ProductRequest $request, Product $product, CatalogRecordService $records, ProductImageService $productImages): RedirectResponse
    {
        $data = $request->validated();
        $vehicleTypeIds = $data['vehicle_types'] ?? [];
        $entries = $productImages->normalizeEntries($data['image_entries'] ?? []);
        $files = $this->uploadedImages($request);
        $primaryIndex = $this->primaryImageIndex($request);
        unset($data['vehicle_types'], $data['images'], $data['image_entries'], $data['primary_image_index']);

        DB::transaction(function () use ($data, $entries, $files, $primaryIndex, $product, $productImages, $records, $request, $vehicleTypeIds): void {
            $records->update($product, $data, $this->module(), $request, array_keys($data));
            $product->vehicleTypes()->sync($vehicleTypeIds);
            $productImages->update($product, $entries);
            $productImages->add($product, $files, $primaryIndex);
        });

        return $this->showRedirect($product, $request, 'Producto actualizado.');
    }

    public function deleteImage(Request $request, ProductImage $productImage, ProductImageService $productImages): RedirectResponse
    {
        $this->authorize('update', $productImage->product);
        $productImages->delete($productImage);

        return back()->with('success', 'Imagen eliminada.');
    }

    public function toggle(Request $request, Product $product, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $product);
        $records->toggle($product, $this->module(), $request);

        return back()->with('success', 'Estado de producto actualizado.');
    }

    /**
     * @return class-string<Product>
     */
    protected function modelClass(): string
    {
        return Product::class;
    }

    protected function module(): string
    {
        return 'products';
    }

    protected function pluralKey(): string
    {
        return 'products';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Product $record */
        $primaryImage = $record->images->firstWhere('is_primary', true) ?? $record->images->first();

        return [
            'id' => $record->id,
            'code' => $record->code,
            'sku' => $record->sku,
            'barcode' => $record->barcode,
            'name' => $record->name,
            'description' => $record->description,
            'category_id' => $record->category_id,
            'category_name' => $record->category->name,
            'subcategory_id' => $record->subcategory_id,
            'subcategory_name' => $record->subcategory?->name,
            'brand_id' => $record->brand_id,
            'brand_name' => $record->brand?->name,
            'model' => $record->model,
            'measure' => $record->measure,
            'type' => $record->type,
            'unit' => $record->unit,
            'purchase_price' => $record->purchase_price,
            'sale_price' => $record->sale_price,
            'minimum_stock' => $record->minimum_stock,
            'width' => $record->width,
            'profile' => $record->profile,
            'rim_diameter' => $record->rim_diameter,
            'load_index' => $record->load_index,
            'speed_index' => $record->speed_index,
            'construction_type' => $record->construction_type,
            'terrain_type' => $record->terrain_type,
            'dot_info' => $record->dot_info,
            'active' => $record->active,
            'featured' => $record->featured,
            'primary_image_url' => $this->imageUrl($primaryImage?->path),
            'images_count' => $record->images->count(),
            'images' => $record->images->map(fn (ProductImage $image): array => [
                'id' => $image->id,
                'url' => $this->imageUrl($image->path),
                'is_primary' => $image->is_primary,
                'sort_order' => $image->sort_order,
            ])->values()->all(),
            'vehicle_type_ids' => $record->vehicleTypes->pluck('id')->values()->all(),
            'vehicle_types' => $record->vehicleTypes->pluck('name')->values()->all(),
        ];
    }

    /**
     * @return array{categories:list<array{id:int,name:string}>,subcategories:list<array{id:int,name:string,category_id:int}>,brands:list<array{id:int,name:string}>,vehicleTypes:list<array{id:int,name:string}>}
     */
    private function options(): array
    {
        return [
            'categories' => $this->optionList(Category::query()->where('active', true)->orderBy('name')->get()),
            'subcategories' => Subcategory::query()
                ->where('active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'category_id'])
                ->map(fn (Subcategory $subcategory): array => [
                    'id' => (int) $subcategory->id,
                    'name' => (string) $subcategory->name,
                    'category_id' => (int) $subcategory->category_id,
                ])
                ->all(),
            'brands' => $this->optionList(Brand::query()->where('active', true)->orderBy('name')->get()),
            'vehicleTypes' => $this->optionList(VehicleType::query()->where('active', true)->orderBy('name')->get()),
        ];
    }

    private function primaryImageIndex(Request $request): ?int
    {
        $value = $request->input('primary_image_index');

        return $value === null || $value === '' ? null : (int) $value;
    }

    private function showRedirect(Product $product, Request $request, string $message): RedirectResponse
    {
        $query = [];

        foreach (['q', 'active', 'category_id', 'page', 'per_page', 'sort', 'direction'] as $key) {
            $value = $request->query($key);

            if (is_scalar($value) && $value !== '') {
                $query[$key] = $value;
            }
        }

        return to_route('products.show', ['product' => $product, ...$query])->with('success', $message);
    }

    /**
     * @return list<UploadedFile>
     */
    private function uploadedImages(Request $request): array
    {
        $files = $request->file('images', []);

        if (! is_array($files)) {
            return [];
        }

        return array_values($files);
    }
}
