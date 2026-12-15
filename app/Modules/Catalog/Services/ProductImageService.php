<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\ProductImage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class ProductImageService
{
    public function __construct(private readonly CatalogImageService $images) {}

    /**
     * @param  list<UploadedFile>  $files
     */
    public function add(Product $product, array $files, ?int $primaryIndex = null): void
    {
        if ($files === []) {
            return;
        }

        $chosenIndex = $primaryIndex !== null && isset($files[$primaryIndex]) ? $primaryIndex : null;
        $hasPrimary = $product->images()->where('is_primary', true)->exists();
        $nextOrder = (int) $product->images()->max('sort_order');

        DB::transaction(function () use ($product, $files, $chosenIndex, $hasPrimary, &$nextOrder): void {
            if ($chosenIndex !== null) {
                $product->images()->where('is_primary', true)->update(['is_primary' => false]);
            }

            foreach ($files as $index => $file) {
                $path = $this->images->store($file, 'products');
                $isPrimary = $chosenIndex === $index || ($chosenIndex === null && ! $hasPrimary && $index === 0);

                $product->images()->create([
                    'path' => $path,
                    'is_primary' => $isPrimary,
                    'sort_order' => ++$nextOrder,
                ]);
            }
        });
    }

    /**
     * @param  list<array{id:int,is_primary:bool,sort_order:int,remove:bool}>  $entries
     */
    public function update(Product $product, array $entries): void
    {
        $removedPaths = [];

        DB::transaction(function () use ($product, $entries, &$removedPaths): void {
            foreach ($entries as $entry) {
                $image = $product->images()->findOrFail($entry['id']);
                if ($entry['remove']) {
                    $removedPaths[] = $image->path;
                    $image->delete();

                    continue;
                }

                $image->update([
                    'is_primary' => $entry['is_primary'],
                    'sort_order' => $entry['sort_order'],
                ]);
            }

            $this->ensurePrimaryImage($product);
        });

        foreach ($removedPaths as $path) {
            $this->images->delete($path);
        }
    }

    /**
     * @param  array<int|string, mixed>  $entries
     * @return list<array{id:int,is_primary:bool,sort_order:int,remove:bool}>
     */
    public function normalizeEntries(array $entries): array
    {
        $normalized = [];

        foreach ($entries as $entry) {
            if (! is_array($entry)) {
                continue;
            }

            $normalized[] = [
                'id' => (int) ($entry['id'] ?? 0),
                'is_primary' => filter_var($entry['is_primary'] ?? false, FILTER_VALIDATE_BOOLEAN),
                'sort_order' => (int) ($entry['sort_order'] ?? 0),
                'remove' => filter_var($entry['remove'] ?? false, FILTER_VALIDATE_BOOLEAN),
            ];
        }

        return $normalized;
    }

    public function delete(ProductImage $image): void
    {
        $path = $image->path;
        $product = $image->product;

        DB::transaction(function () use ($image, $product): void {
            $image->delete();
            $this->ensurePrimaryImage($product);
        });

        $this->images->delete($path);
    }

    private function ensurePrimaryImage(Product $product): void
    {
        if ($product->images()->where('is_primary', true)->exists()) {
            return;
        }

        $product->images()->orderBy('sort_order')->first()?->update(['is_primary' => true]);
    }
}
