<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use Illuminate\Support\Facades\DB;

class ComboItemService
{
    public function __construct(private readonly ComboPricingService $pricing) {}

    /**
     * @param  list<array{product_id:int,quantity:int}>  $items
     */
    public function sync(Combo $combo, array $items): void
    {
        DB::transaction(function () use ($combo, $items): void {
            $combo->items()->delete();

            foreach ($items as $item) {
                $combo->items()->create($item);
            }
        });
    }

    /**
     * @return array{items:list<array{id:int,product_id:int,name:string,quantity:int,unit_price:string,subtotal:string}>,reference_total:string,discount:string}
     */
    public function details(Combo $combo): array
    {
        $items = $combo->items->map(function (ComboItem $item): array {
            $unitPrice = (float) $item->product->sale_price;

            return [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'name' => $item->product->name,
                'quantity' => $item->quantity,
                'unit_price' => number_format($unitPrice, 2, '.', ''),
                'subtotal' => number_format($unitPrice * $item->quantity, 2, '.', ''),
            ];
        })->values()->all();

        return [
            'items' => $items,
            ...$this->pricing->calculate($combo->items, (float) $combo->price),
        ];
    }
}
