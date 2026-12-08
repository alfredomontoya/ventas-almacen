<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\BrandRequest;
use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Services\CatalogImageService;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BrandController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Brand::class);

        return Inertia::render('Catalog/Brands/Index', $this->pageData('brands', $this->paginate($request), $request));
    }

    public function store(BrandRequest $request, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, null, 'image');

        return back()->with('success', 'Marca creada.');
    }

    public function update(BrandRequest $request, Brand $brand, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, $brand, 'image');

        return back()->with('success', 'Marca actualizada.');
    }

    public function toggle(Request $request, Brand $brand, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $brand);
        $records->toggle($brand, $this->module(), $request);

        return back()->with('success', 'Estado de marca actualizado.');
    }

    /**
     * @return class-string<Brand>
     */
    protected function modelClass(): string
    {
        return Brand::class;
    }

    protected function module(): string
    {
        return 'brands';
    }

    protected function pluralKey(): string
    {
        return 'brands';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Brand $record */
        return [
            'id' => $record->id,
            'name' => $record->name,
            'description' => $record->description,
            'image_url' => $this->imageUrl($record->image_path),
            'active' => $record->active,
        ];
    }
}
