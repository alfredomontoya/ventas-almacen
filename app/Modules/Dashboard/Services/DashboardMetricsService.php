<?php

namespace App\Modules\Dashboard\Services;

use App\Modules\Catalog\Models\Product;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Customers\Models\Customer;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class DashboardMetricsService
{
    /**
     * @return array<string, mixed>
     */
    public function cards(CarbonImmutable $from, CarbonImmutable $to): array
    {
        $today = CarbonImmutable::today();

        return [
            'sales_today' => $this->sales($today, $today),
            'sales_month' => $this->sales($today->startOfMonth(), $today),
            'income' => $this->money($this->income($from, $to)),
            'expenses' => $this->money($this->expenses($from, $to)),
            'products' => $this->products(),
            'customers' => Customer::query()->where('active', true)->count(),
            'credits' => $this->credits(),
        ];
    }

    /**
     * @return array{count: int, total: string}
     */
    private function sales(CarbonImmutable $from, CarbonImmutable $to): array
    {
        $query = Sale::query()
            ->where('status', 'confirmed')
            ->whereDate('sale_date', '>=', $from->toDateString())
            ->whereDate('sale_date', '<=', $to->toDateString());

        return [
            'count' => (clone $query)->count(),
            'total' => $this->money((float) $query->sum('total')),
        ];
    }

    private function income(CarbonImmutable $from, CarbonImmutable $to): float
    {
        $sales = (float) Payment::query()
            ->where('status', 'confirmed')
            ->whereDate('paid_at', '>=', $from->toDateString())
            ->whereDate('paid_at', '<=', $to->toDateString())
            ->sum('amount');

        $credits = (float) CreditPayment::query()
            ->where('status', 'confirmed')
            ->whereDate('paid_at', '>=', $from->toDateString())
            ->whereDate('paid_at', '<=', $to->toDateString())
            ->sum('amount');

        return $sales + $credits;
    }

    private function expenses(CarbonImmutable $from, CarbonImmutable $to): float
    {
        return (float) Purchase::query()
            ->where('status', 'confirmed')
            ->whereDate('purchase_date', '>=', $from->toDateString())
            ->whereDate('purchase_date', '<=', $to->toDateString())
            ->sum('total');
    }

    /**
     * @return array{total: int, low_stock: int, out_of_stock: int}
     */
    private function products(): array
    {
        /** @var Collection<int, Product> $products */
        $products = Product::query()
            ->withSum('inventory as stock_quantity', 'quantity')
            ->get(['products.id', 'products.minimum_stock']);

        $outOfStock = $products->filter(
            fn (Product $product): bool => (int) $product->getAttribute('stock_quantity') <= 0
        )->count();

        $lowStock = $products->filter(
            fn (Product $product): bool => $this->isLowStock($product)
        )->count();

        return [
            'total' => $products->count(),
            'low_stock' => $lowStock,
            'out_of_stock' => $outOfStock,
        ];
    }

    private function isLowStock(Product $product): bool
    {
        $stock = (int) $product->getAttribute('stock_quantity');

        return $stock > 0 && $stock <= (int) $product->minimum_stock;
    }

    /**
     * @return array{pending: int, overdue: int, receivable: string}
     */
    private function credits(): array
    {
        $active = Credit::query()
            ->whereNull('annulled_at')
            ->where('status', '!=', 'annulled');

        $overdue = CreditInstallment::query()
            ->whereHas('credit', fn (Builder $credit) => $credit
                ->whereNull('annulled_at')
                ->where('status', '!=', 'annulled'))
            ->whereColumn('paid_amount', '<', 'total_amount')
            ->where('status', '!=', 'cancelled')
            ->whereDate('due_date', '<', CarbonImmutable::today()->toDateString());

        return [
            'pending' => (clone $active)->where('balance', '>', 0)->count(),
            'overdue' => $overdue->count(),
            'receivable' => $this->money((float) (clone $active)->sum('balance')),
        ];
    }

    private function money(float $value): string
    {
        return number_format($value, 2, '.', '');
    }
}
