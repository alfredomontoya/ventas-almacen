<?php

namespace App\Modules\Dashboard\Services;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use stdClass;

class DashboardBreakdownService
{
    /**
     * @return list<array{name: string, quantity: int, total: string}>
     */
    public function topProducts(CarbonImmutable $from, CarbonImmutable $to): array
    {
        return DB::table('sale_details')
            ->join('sales', 'sales.id', '=', 'sale_details.sale_id')
            ->whereNull('sales.deleted_at')
            ->where('sales.status', 'confirmed')
            ->whereDate('sales.sale_date', '>=', $from->toDateString())
            ->whereDate('sales.sale_date', '<=', $to->toDateString())
            ->whereNotNull('sale_details.product_id')
            ->groupBy('sale_details.product_id', 'sale_details.name')
            ->selectRaw('sale_details.name as name, SUM(sale_details.quantity) as quantity, SUM(sale_details.subtotal) as total')
            ->orderByDesc('quantity')
            ->limit(5)
            ->get()
            ->map(fn (stdClass $row): array => $this->row($row))
            ->all();
    }

    /**
     * @return list<array{name: string, quantity: int, total: string}>
     */
    public function categories(CarbonImmutable $from, CarbonImmutable $to): array
    {
        return DB::table('sale_details')
            ->join('sales', 'sales.id', '=', 'sale_details.sale_id')
            ->join('products', 'products.id', '=', 'sale_details.product_id')
            ->join('categories', 'categories.id', '=', 'products.category_id')
            ->whereNull('sales.deleted_at')
            ->where('sales.status', 'confirmed')
            ->whereDate('sales.sale_date', '>=', $from->toDateString())
            ->whereDate('sales.sale_date', '<=', $to->toDateString())
            ->groupBy('categories.id', 'categories.name')
            ->selectRaw('categories.name as name, SUM(sale_details.quantity) as quantity, SUM(sale_details.subtotal) as total')
            ->orderByDesc('total')
            ->limit(8)
            ->get()
            ->map(fn (stdClass $row): array => $this->row($row))
            ->all();
    }

    /**
     * @return array{name: string, quantity: int, total: string}
     */
    private function row(stdClass $row): array
    {
        return [
            'name' => (string) $row->name,
            'quantity' => (int) $row->quantity,
            'total' => number_format((float) $row->total, 2, '.', ''),
        ];
    }
}
