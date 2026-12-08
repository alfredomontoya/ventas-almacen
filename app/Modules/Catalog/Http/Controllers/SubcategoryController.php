<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\SubcategoryRequest;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Services\CatalogImageService;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SubcategoryController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Subcategory::class);

        return Inertia::render('Catalog/Subcategories/Index', $this->pageData(
            'subcategories',
            $this->paginate(
                $request,
                ['name', 'description'],
                [
                    'name' => 'name',
                    'description' => 'description',
                    'category' => 'category_id',
                    'active' => 'active',
                ],
                ['category'],
                'category_id'
            ),
            $request,
            [],
            $this->options()
        ));
    }

    public function store(SubcategoryRequest $request, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, null, 'image');

        return back()->with('success', 'Subcategoría creada.');
    }

    public function update(SubcategoryRequest $request, Subcategory $subcategory, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $this->saveRecord($request, $request->validated(), $records, $images, $subcategory, 'image');

        return back()->with('success', 'Subcategoría actualizada.');
    }

    public function toggle(Request $request, Subcategory $subcategory, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $subcategory);
        $records->toggle($subcategory, $this->module(), $request);

        return back()->with('success', 'Estado de subcategoría actualizado.');
    }

    /**
     * @return class-string<Subcategory>
     */
    protected function modelClass(): string
    {
        return Subcategory::class;
    }

    protected function module(): string
    {
        return 'subcategories';
    }

    protected function pluralKey(): string
    {
        return 'subcategories';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Subcategory $record */
        return [
            'id' => $record->id,
            'category_id' => $record->category_id,
            'category_name' => $record->category->name,
            'name' => $record->name,
            'description' => $record->description,
            'image_url' => $this->imageUrl($record->image_path),
            'active' => $record->active,
        ];
    }

    /**
     * @return array{categories:list<array{id:int,name:string}>}
     */
    private function options(): array
    {
        return [
            'categories' => $this->optionList(Category::query()->where('active', true)->orderBy('name')->get()),
        ];
    }
}
