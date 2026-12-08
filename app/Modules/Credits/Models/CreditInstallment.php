<?php

namespace App\Modules\Credits\Models;

use Database\Factories\Modules\Credits\Models\CreditInstallmentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property string $paid_principal
 * @property string $paid_interest
 */
#[Fillable([
    'credit_id',
    'number',
    'due_date',
    'principal_amount',
    'interest_amount',
    'total_amount',
    'paid_principal',
    'paid_interest',
    'paid_amount',
    'status',
    'paid_at',
])]
class CreditInstallment extends Model
{
    /** @use HasFactory<CreditInstallmentFactory> */
    use HasFactory;

    protected static function newFactory(): CreditInstallmentFactory
    {
        return CreditInstallmentFactory::new();
    }

    protected function casts(): array
    {
        return [
            'number' => 'integer',
            'due_date' => 'date',
            'principal_amount' => 'decimal:2',
            'interest_amount' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'paid_principal' => 'decimal:2',
            'paid_interest' => 'decimal:2',
            'paid_amount' => 'decimal:2',
            'paid_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Credit, $this>
     */
    public function credit(): BelongsTo
    {
        return $this->belongsTo(Credit::class);
    }
}
