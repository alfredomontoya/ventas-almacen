<?php

namespace App\Modules\Dashboard\Services;

use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use Carbon\CarbonImmutable;
use stdClass;

class DashboardChartService
{
    private const MONTHS = [
        'ene', 'feb', 'mar', 'abr', 'may', 'jun',
        'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
    ];

    public function __construct(private readonly DashboardBreakdownService $breakdown) {}

    /**
     * @return array<string, mixed>
     */
    public function charts(CarbonImmutable $from, CarbonImmutable $to): array
    {
        return [
            'daily' => $this->daily($from, $to),
            'monthly' => $this->monthly(),
            'top_products' => $this->breakdown->topProducts($from, $to),
            'categories' => $this->breakdown->categories($from, $to),
        ];
    }

    /**
     * @return list<array{date: string, label: string, sales: float, income: float, expenses: float}>
     */
    private function daily(CarbonImmutable $from, CarbonImmutable $to): array
    {
        $sales = $this->dailySales($from, $to);
        $income = $this->dailyIncome($from, $to);
        $expenses = $this->dailyExpenses($from, $to);
        $rows = [];

        for ($date = $from; $date->lte($to); $date = $date->addDay()) {
            $key = $date->toDateString();

            $rows[] = [
                'date' => $key,
                'label' => $date->format('d/m'),
                'sales' => round($sales[$key] ?? 0, 2),
                'income' => round($income[$key] ?? 0, 2),
                'expenses' => round($expenses[$key] ?? 0, 2),
            ];
        }

        return $rows;
    }

    /**
     * @return list<array{month: string, label: string, sales: float, income: float, expenses: float}>
     */
    private function monthly(): array
    {
        $today = CarbonImmutable::today();
        $start = $today->subMonthsNoOverflow(11)->startOfMonth();
        $end = $today->endOfMonth();
        $sales = $this->dailySales($start, $end);
        $income = $this->dailyIncome($start, $end);
        $expenses = $this->dailyExpenses($start, $end);
        $rows = [];

        for ($month = $start; $month->lte($end); $month = $month->addMonthNoOverflow()) {
            $key = $month->format('Y-m');

            $rows[] = [
                'month' => $key,
                'label' => self::MONTHS[$month->month - 1].' '.$month->year,
                'sales' => round($this->sumMonth($sales, $key), 2),
                'income' => round($this->sumMonth($income, $key), 2),
                'expenses' => round($this->sumMonth($expenses, $key), 2),
            ];
        }

        return $rows;
    }

    /**
     * @param  array<string, float>  $totals
     */
    private function sumMonth(array $totals, string $month): float
    {
        $sum = 0.0;

        foreach ($totals as $date => $amount) {
            if (str_starts_with($date, $month)) {
                $sum += $amount;
            }
        }

        return $sum;
    }

    /**
     * @return array<string, float>
     */
    private function dailySales(CarbonImmutable $from, CarbonImmutable $to): array
    {
        return Sale::query()
            ->where('status', 'confirmed')
            ->whereDate('sale_date', '>=', $from->toDateString())
            ->whereDate('sale_date', '<=', $to->toDateString())
            ->selectRaw('DATE(sale_date) as day, SUM(total) as total')
            ->groupBy('day')
            ->toBase()
            ->get()
            ->mapWithKeys(fn (stdClass $row): array => [(string) $row->day => (float) $row->total])
            ->all();
    }

    /**
     * @return array<string, float>
     */
    private function dailyIncome(CarbonImmutable $from, CarbonImmutable $to): array
    {
        $sales = Payment::query()
            ->where('status', 'confirmed')
            ->whereDate('paid_at', '>=', $from->toDateString())
            ->whereDate('paid_at', '<=', $to->toDateString())
            ->selectRaw('DATE(paid_at) as day, SUM(amount) as total')
            ->groupBy('day')
            ->toBase()
            ->get()
            ->mapWithKeys(fn (stdClass $row): array => [(string) $row->day => (float) $row->total])
            ->all();

        $credits = CreditPayment::query()
            ->where('status', 'confirmed')
            ->whereDate('paid_at', '>=', $from->toDateString())
            ->whereDate('paid_at', '<=', $to->toDateString())
            ->selectRaw('DATE(paid_at) as day, SUM(amount) as total')
            ->groupBy('day')
            ->toBase()
            ->get()
            ->mapWithKeys(fn (stdClass $row): array => [(string) $row->day => (float) $row->total])
            ->all();

        return $this->mergeTotals($sales, $credits);
    }

    /**
     * @return array<string, float>
     */
    private function dailyExpenses(CarbonImmutable $from, CarbonImmutable $to): array
    {
        return Purchase::query()
            ->where('status', 'confirmed')
            ->whereDate('purchase_date', '>=', $from->toDateString())
            ->whereDate('purchase_date', '<=', $to->toDateString())
            ->selectRaw('DATE(purchase_date) as day, SUM(total) as total')
            ->groupBy('day')
            ->toBase()
            ->get()
            ->mapWithKeys(fn (stdClass $row): array => [(string) $row->day => (float) $row->total])
            ->all();
    }

    /**
     * @param  array<string, float>  $sales
     * @param  array<string, float>  $credits
     * @return array<string, float>
     */
    private function mergeTotals(array $sales, array $credits): array
    {
        foreach ($credits as $day => $amount) {
            $sales[$day] = ($sales[$day] ?? 0) + $amount;
        }

        return $sales;
    }
}
