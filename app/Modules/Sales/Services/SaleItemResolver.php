<?php

namespace App\Modules\Sales\Services;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Service;

class SaleItemResolver
{
    /**
     * @param  list<array<string, mixed>>  $items
     * @return list<array<string, mixed>>
     */
    public function resolve(array $items): array
    {
        $resolved = [];

        foreach ($items as $item) {
            $resolved[] = $this->resolveItem($item);
        }

        return $resolved;
    }

    /**
     * @param  array<string, mixed>  $item
     * @return array<string, mixed>
     */
    private function resolveItem(array $item): array
    {
        $type = (string) $item['item_type'];
        $model = match ($type) {
            'product' => Product::query()->findOrFail((int) $item['item_id']),
            'combo' => Combo::query()->findOrFail((int) $item['item_id']),
            'service' => Service::query()->findOrFail((int) $item['item_id']),
            default => abort(422, 'Tipo de ítem inválido.'),
        };
        $quantity = (int) $item['quantity'];
        $price = (float) ($type === 'product' ? $model->sale_price : $model->price);
        $discount = round((float) ($item['discount'] ?? 0), 2);
        $subtotal = round(($quantity * $price) - $discount, 2);
        abort_if($subtotal < 0, 422, 'El descuento de una línea no puede superar su importe.');

        return [
            'item_type' => $type,
            'product_id' => $type === 'product' ? $model->id : null,
            'combo_id' => $type === 'combo' ? $model->id : null,
            'service_id' => $type === 'service' ? $model->id : null,
            'name' => $model->name,
            'sku' => $type === 'product' ? $model->sku : null,
            'quantity' => $quantity,
            'unit_price' => $price,
            'discount' => $discount,
            'subtotal' => $subtotal,
        ];
    }
}
