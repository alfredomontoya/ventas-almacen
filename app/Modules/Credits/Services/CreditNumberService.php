<?php

namespace App\Modules\Credits\Services;

use App\Modules\Credits\Models\Credit;
use Illuminate\Support\Facades\DB;

class CreditNumberService
{
    public function next(): string
    {
        return DB::transaction(function (): string {
            $prefix = 'CRE-'.now()->format('Ymd');
            $last = Credit::withTrashed()
                ->where('number', 'like', "{$prefix}-%")
                ->lockForUpdate()
                ->orderByDesc('number')
                ->value('number');

            $sequence = is_string($last) ? (int) substr($last, -4) + 1 : 1;

            return sprintf('%s-%04d', $prefix, $sequence);
        });
    }
}
