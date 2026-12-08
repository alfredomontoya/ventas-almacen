<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Catalog\Models\ComboItem;
use Illuminate\Database\Eloquent\Collection;

class ComboPricingService
{
    /**
     * @param  Collection<int, ComboItem>  $items
     * @return array{reference_total: string, discount: string}
     */
    public function calculate(Collection $items, float $comboPrice): array
    {
        $referenceTotal = $items->sum(fn (ComboItem $item): float => (float) $item->product->sale_price * $item->quantity);

        return [
            'reference_total' => number_format($referenceTotal, 2, '.', ''),
            'discount' => number_format(max(0, $referenceTotal - $comboPrice), 2, '.', ''),
        ];
    }
}
