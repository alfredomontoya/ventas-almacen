<?php

namespace App\Modules\Purchases\Services;

use App\Modules\Purchases\Models\Purchase;
use Illuminate\Support\Facades\DB;

class PurchaseNumberService
{
    public function next(): string
    {
        return DB::transaction(function (): string {
            $prefix = 'CMP-'.now()->format('Ymd');
            $last = Purchase::withTrashed()
                ->where('number', 'like', "{$prefix}-%")
                ->lockForUpdate()
                ->orderByDesc('number')
                ->value('number');

            $sequence = is_string($last) ? (int) substr($last, -4) + 1 : 1;

            return sprintf('%s-%04d', $prefix, $sequence);
        });
    }
}
