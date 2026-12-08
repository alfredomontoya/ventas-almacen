<?php

namespace App\Modules\Credits\Services;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Modules\Credits\Models\Credit;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

class CreditQueryService
{
    use HandlesTableQuery;

    public function __construct(private readonly CreditPresenter $presenter) {}

    public function paginate(Request $request): LengthAwarePaginator
    {
        $search = trim((string) $request->input('q', ''));

        $query = Credit::query()
            ->with(['customer', 'sale', 'user', 'installments'])
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $builder) use ($search): void {
                    $builder->where('number', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn (Builder $customer) => $customer->where('name', 'like', "%{$search}%"))
                        ->orWhereHas('sale', fn (Builder $sale) => $sale->where('number', 'like', "%{$search}%"));
                });
            })
            ->when($request->filled('status'), fn (Builder $query) => $this->applyStatus(
                $query,
                (string) $request->input('status')
            ))
            ->when($request->filled('from'), fn (Builder $query) => $query->whereDate('start_date', '>=', $request->input('from')))
            ->when($request->filled('to'), fn (Builder $query) => $query->whereDate('start_date', '<=', $request->input('to')));

        return $this->applyTableSort(
            $query,
            $request,
            [
                'number' => 'number',
                'start' => 'start_date',
                'total' => 'total_amount',
                'paid' => 'paid_amount',
                'balance' => 'balance',
                'next' => 'next_due_date',
                'status' => 'status',
            ],
            'id',
            'desc'
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (Credit $credit): array => $this->presenter->row($credit));
    }

    /**
     * @return array<string, string|null>
     */
    public function filters(Request $request): array
    {
        return [
            'q' => trim((string) $request->input('q', '')),
            'status' => $request->filled('status') ? (string) $request->input('status') : null,
            'from' => $request->filled('from') ? (string) $request->input('from') : null,
            'to' => $request->filled('to') ? (string) $request->input('to') : null,
        ];
    }

    private function applyStatus(Builder $query, string $status): void
    {
        if ($status === 'overdue') {
            $query->whereHas('installments', function (Builder $installment): void {
                $installment->whereDate('due_date', '<', now()->toDateString())
                    ->whereColumn('paid_amount', '<', 'total_amount')
                    ->where('status', '!=', 'cancelled');
            });

            return;
        }

        $query->where('status', $status);
    }
}
