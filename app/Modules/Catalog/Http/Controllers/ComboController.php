<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\ComboRequest;
use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Services\CatalogImageService;
use App\Modules\Catalog\Services\CatalogRecordService;
use App\Modules\Catalog\Services\ComboItemService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ComboController extends CatalogController
{
    public function __construct(private readonly ComboItemService $comboItems) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Combo::class);

        return Inertia::render('Catalog/Combos/Index', $this->pageData(
            'combos',
            $this->paginate(
                $request,
                ['name', 'description'],
                ['name' => 'name', 'price' => 'price', 'active' => 'active'],
                ['items.product']
            ),
            $request,
            [],
            $this->options()
        ));
    }

    public function store(ComboRequest $request, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $data = $request->validated();
        $items = $data['items'] ?? [];
        unset($data['items']);

        $combo = $this->saveRecord($request, $data, $records, $images, null, 'image');
        /** @var Combo $combo */
        $this->comboItems->sync($combo, $items);

        return back()->with('success', 'Combo creado.');
    }

    public function update(ComboRequest $request, Combo $combo, CatalogRecordService $records, CatalogImageService $images): RedirectResponse
    {
        $data = $request->validated();
        $items = $data['items'] ?? [];
        unset($data['items']);

        $this->saveRecord($request, $data, $records, $images, $combo, 'image');
        $this->comboItems->sync($combo, $items);

        return back()->with('success', 'Combo actualizado.');
    }

    public function toggle(Request $request, Combo $combo, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $combo);
        $records->toggle($combo, $this->module(), $request);

        return back()->with('success', 'Estado de combo actualizado.');
    }

    /**
     * @return class-string<Combo>
     */
    protected function modelClass(): string
    {
        return Combo::class;
    }

    protected function module(): string
    {
        return 'combos';
    }

    protected function pluralKey(): string
    {
        return 'combos';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Combo $record */
        return [
            'id' => $record->id,
            'name' => $record->name,
            'description' => $record->description,
            'image_url' => $this->imageUrl($record->image_path),
            'price' => $record->price,
            'active' => $record->active,
            ...$this->comboItems->details($record),
        ];
    }

    /**
     * @return array{products:list<array{id:int,name:string,price:string}>}
     */
    private function options(): array
    {
        $products = [];

        foreach (Product::query()->where('active', true)->orderBy('name')->get() as $product) {
            $products[] = [
                'id' => $product->id,
                'name' => $product->name,
                'price' => number_format((float) $product->sale_price, 2, '.', ''),
            ];
        }

        return ['products' => $products];
    }
}
