<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\CategoryRequest;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Services\CatalogImageService;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Category::class);

        return Inertia::render('Catalog/Categories/Index', $this->pageData('categories', $this->paginate($request), $request));
    }

    public function store(CategoryRequest $request, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, null, 'image');

        return back()->with('success', 'Categoría creada.');
    }

    public function update(CategoryRequest $request, Category $category, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, $category, 'image');

        return back()->with('success', 'Categoría actualizada.');
    }

    public function toggle(Request $request, Category $category, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $category);
        $records->toggle($category, $this->module(), $request);

        return back()->with('success', 'Estado de categoría actualizado.');
    }

    /**
     * @return class-string<Category>
     */
    protected function modelClass(): string
    {
        return Category::class;
    }

    protected function module(): string
    {
        return 'categories';
    }

    protected function pluralKey(): string
    {
        return 'categories';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Category $record */
        return [
            'id' => $record->id,
            'name' => $record->name,
            'description' => $record->description,
            'image_url' => $this->imageUrl($record->image_path),
            'active' => $record->active,
        ];
    }
}
