<?php

namespace App\Modules\Sales\Services;

use App\Modules\Sales\Models\Sale;
use Illuminate\Support\Facades\DB;

class SaleNumberService
{
    public function next(): string
    {
        return DB::transaction(function (): string {
            $prefix = 'VEN-'.now()->format('Ymd');
            $last = Sale::withTrashed()
                ->where('number', 'like', "{$prefix}-%")
                ->lockForUpdate()
                ->orderByDesc('number')
                ->value('number');

            $sequence = is_string($last) ? (int) substr($last, -4) + 1 : 1;

            return sprintf('%s-%04d', $prefix, $sequence);
        });
    }
}
