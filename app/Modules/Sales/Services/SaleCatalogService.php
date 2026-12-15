<?php

namespace App\Modules\Sales\Services;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\ProductImage;
use App\Modules\Catalog\Models\Service;
use App\Modules\Customers\Models\Customer;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Support\Facades\Storage;

class SaleCatalogService
{
    /**
     * @return list<array<string, mixed>>
     */
    public function products(): array
    {
        return Product::query()
            ->with(['brand', 'category', 'images', 'inventory'])
            ->where('active', true)
            ->orderBy('name')
            ->get()
            ->map(fn (Product $product): array => [
                'id' => (int) $product->id,
                'name' => $product->name,
                'code' => $product->code,
                'sku' => $product->sku,
                'barcode' => $product->barcode,
                'brand' => $product->brand?->name,
                'category' => $product->category?->name,
                'measure' => $product->measure,
                'price' => (string) $product->sale_price,
                'image_url' => $this->imageUrl(
                    $product->images->firstWhere('is_primary', true) ?? $product->images->first()
                ),
                'stocks' => $product->inventory->map(fn (Inventory $row): array => [
                    'warehouse_id' => (int) $row->warehouse_id,
                    'quantity' => (int) $row->quantity,
                ])->all(),
            ])->all();
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function combos(): array
    {
        return Combo::query()
            ->with('items')
            ->where('active', true)
            ->orderBy('name')
            ->get()
            ->map(fn (Combo $combo): array => [
                'id' => (int) $combo->id,
                'name' => $combo->name,
                'price' => (string) $combo->price,
                'components' => $combo->items->map(fn (ComboItem $item): array => [
                    'product_id' => (int) $item->product_id,
                    'quantity' => (int) $item->quantity,
                ])->all(),
            ])->all();
    }

    /**
     * @return list<array{id:int,name:string,price:string}>
     */
    public function services(): array
    {
        return Service::query()
            ->where('active', true)
            ->orderBy('name')
            ->get()
            ->map(fn (Service $service): array => [
                'id' => (int) $service->id,
                'name' => $service->name,
                'price' => (string) $service->price,
            ])->all();
    }

    /**
     * @return list<array{id:int,name:string}>
     */
    public function customers(): array
    {
        return Customer::query()
            ->where('active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Customer $customer): array => ['id' => (int) $customer->id, 'name' => $customer->name])
            ->all();
    }

    /**
     * @return list<array{id:int,name:string,is_default:bool}>
     */
    public function warehouses(): array
    {
        return Warehouse::query()
            ->where('active', true)
            ->orderByDesc('is_default')
            ->orderBy('name')
            ->get()
            ->map(fn (Warehouse $warehouse): array => [
                'id' => (int) $warehouse->id,
                'name' => $warehouse->name,
                'is_default' => (bool) $warehouse->is_default,
            ])->all();
    }

    private function imageUrl(?ProductImage $image): ?string
    {
        return $image === null ? null : Storage::disk('public')->url($image->path);
    }
}
