<?php

namespace App\Modules\PublicSite\Services;

use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\ProductImage;
use App\Modules\Catalog\Models\Service;
use App\Modules\Settings\Models\CompanySettings;
use App\Modules\Settings\Services\CompanySettingsService;
use Illuminate\Support\Facades\Storage;

class PublicHomeService
{
    private const FEATURED_LIMIT = 8;

    private const SERVICE_LIMIT = 6;

    public function __construct(private readonly CompanySettingsService $settings) {}

    /**
     * @return array{
     *     company: array<string, mixed>,
     *     products: list<array<string, mixed>>,
     *     services: list<array<string, mixed>>
     * }
     */
    public function data(): array
    {
        $settings = $this->settings->get();

        return [
            'company' => $this->company($settings),
            'products' => $this->products(),
            'services' => $this->services(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function company(CompanySettings $settings): array
    {
        return [
            'name' => config('app.name', $settings->company_name),
            'nit' => $settings->nit,
            'address' => $settings->address,
            'phone' => $settings->phone,
            'email' => $settings->email,
            'website' => $settings->website,
            'mission' => $settings->mission,
            'vision' => $settings->vision,
            'social_links' => $settings->social_links ?? [],
            'logo_url' => $this->url($settings->logo_path),
            'hero_image_url' => $this->url($settings->hero_image_path),
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function products(): array
    {
        $featured = Product::query()
            ->where('active', true)
            ->where('featured', true)
            ->with(['images', 'brand', 'category'])
            ->latest('id')
            ->limit(self::FEATURED_LIMIT)
            ->get();

        $products = $featured->isNotEmpty()
            ? $featured
            : Product::query()
                ->where('active', true)
                ->with(['images', 'brand', 'category'])
                ->latest('id')
                ->limit(self::FEATURED_LIMIT)
                ->get();

        return $products->map(fn (Product $product): array => $this->product($product))->values()->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function product(Product $product): array
    {
        $image = $product->images->firstWhere('is_primary', true) ?? $product->images->first();

        return [
            'id' => $product->id,
            'name' => $product->name,
            'brand' => $product->brand?->name,
            'category' => $product->category->name,
            'measure' => $product->measure,
            'sale_price' => $product->sale_price,
            'image_url' => $image instanceof ProductImage ? $this->url($image->path) : null,
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function services(): array
    {
        return Service::query()
            ->where('active', true)
            ->orderByDesc('featured')
            ->orderBy('name')
            ->limit(self::SERVICE_LIMIT)
            ->get()
            ->map(fn (Service $service): array => [
                'id' => $service->id,
                'name' => $service->name,
                'description' => $service->description,
                'price' => $service->price,
                'duration_minutes' => $service->duration_minutes,
                'featured' => $service->featured,
            ])
            ->values()
            ->all();
    }

    private function url(?string $path): ?string
    {
        return $path === null ? null : Storage::disk('public')->url($path);
    }
}
