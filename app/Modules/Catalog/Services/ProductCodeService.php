<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use Illuminate\Support\Str;

class ProductCodeService
{
    public function generate(int $categoryId, ?int $brandId = null, ?int $ignoreProductId = null): array
    {
        $category = Category::query()->findOrFail($categoryId);
        $brand = $brandId ? Brand::query()->find($brandId) : null;

        $categoryPrefix = $this->prefix($category->name);
        $brandPrefix = $brand ? $this->prefix($brand->name) : 'GEN';
        $sequence = $this->nextSequence($categoryPrefix, $ignoreProductId);

        return [
            'code' => sprintf('%s-%04d', $categoryPrefix, $sequence),
            'sku' => sprintf('%s-%s-%04d', $brandPrefix, $categoryPrefix, $sequence),
        ];
    }

    public function prefix(string $name): string
    {
        $ascii = Str::of($name)->ascii()->upper()->value();
        $clean = preg_replace('/[^A-Z0-9]+/', ' ', $ascii) ?? '';
        $parts = array_values(array_filter(explode(' ', trim($clean))));
        $letters = '';

        foreach ($parts as $part) {
            if (preg_match('/[A-Z]/', $part) !== 1) {
                continue;
            }

            $letters .= preg_replace('/[^A-Z]/', '', $part) ?? '';
            if (strlen($letters) >= 3) {
                break;
            }
        }

        if ($letters === '') {
            $letters = preg_replace('/[^A-Z0-9]/', '', $ascii) ?? 'PRD';
        }

        $prefix = substr($letters, 0, 3);

        return str_pad($prefix !== '' ? $prefix : 'PRD', 3, 'X');
    }

    private function nextSequence(string $categoryPrefix, ?int $ignoreProductId): int
    {
        $pattern = '/^'.preg_quote($categoryPrefix, '/')."-(\d+)$/";
        $max = 0;

        $codes = Product::query()
            ->when($ignoreProductId, fn ($query) => $query->whereKeyNot($ignoreProductId))
            ->where('code', 'like', $categoryPrefix.'-%')
            ->pluck('code');

        foreach ($codes as $code) {
            if (is_string($code) && preg_match($pattern, $code, $matches) === 1) {
                $max = max($max, (int) $matches[1]);
            }
        }

        $candidate = $max + 1;

        while ($this->exists($categoryPrefix, $candidate, $ignoreProductId)) {
            $candidate++;
        }

        return $candidate;
    }

    private function exists(string $categoryPrefix, int $sequence, ?int $ignoreProductId): bool
    {
        $code = sprintf('%s-%04d', $categoryPrefix, $sequence);

        return Product::query()
            ->when($ignoreProductId, fn ($query) => $query->whereKeyNot($ignoreProductId))
            ->where(function ($query) use ($code, $categoryPrefix, $sequence): void {
                $query->where('code', $code)
                    ->orWhere('sku', 'like', '%-'.$categoryPrefix.'-'.sprintf('%04d', $sequence));
            })
            ->exists();
    }
}
