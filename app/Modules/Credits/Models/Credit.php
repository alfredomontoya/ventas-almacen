<?php

namespace App\Modules\Credits\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Customers\Models\Customer;
use App\Modules\Sales\Models\Sale;
use Database\Factories\Modules\Credits\Models\CreditFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'number',
    'sale_id',
    'customer_id',
    'user_id',
    'start_date',
    'first_due_date',
    'frequency',
    'installments_count',
    'installment_amount',
    'down_payment',
    'principal_amount',
    'interest_rate',
    'interest_total',
    'total_amount',
    'paid_amount',
    'balance',
    'status',
    'annulled_at',
    'annulled_by',
    'notes',
])]
class Credit extends Model
{
    /** @use HasFactory<CreditFactory> */
    use HasFactory;

    use SoftDeletes;

    protected static function newFactory(): CreditFactory
    {
        return CreditFactory::new();
    }

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'first_due_date' => 'date',
            'installments_count' => 'integer',
            'installment_amount' => 'decimal:2',
            'down_payment' => 'decimal:2',
            'principal_amount' => 'decimal:2',
            'interest_rate' => 'decimal:2',
            'interest_total' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'paid_amount' => 'decimal:2',
            'balance' => 'decimal:2',
            'annulled_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Sale, $this>
     */
    public function sale(): BelongsTo
    {
        return $this->belongsTo(Sale::class);
    }

    /**
     * @return BelongsTo<Customer, $this>
     */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function annuller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'annulled_by');
    }

    /**
     * @return HasMany<CreditInstallment, $this>
     */
    public function installments(): HasMany
    {
        return $this->hasMany(CreditInstallment::class)->orderBy('number');
    }

    /**
     * @return HasMany<CreditPayment, $this>
     */
    public function payments(): HasMany
    {
        return $this->hasMany(CreditPayment::class)->latest('id');
    }
}
