<?php

namespace App\Modules\Sales\Models;

use App\Modules\Auth\Models\User;
use App\Modules\Credits\Models\Credit;
use App\Modules\Customers\Models\Customer;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Factories\Modules\Sales\Models\SaleFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'number',
    'customer_id',
    'warehouse_id',
    'user_id',
    'sale_date',
    'payment_type',
    'subtotal',
    'discount',
    'total',
    'amount_tendered',
    'change_due',
    'status',
    'confirmed_at',
    'cancelled_at',
    'cancelled_by',
    'notes',
])]
class Sale extends Model
{
    /** @use HasFactory<SaleFactory> */
    use HasFactory;

    use SoftDeletes;

    protected static function newFactory(): SaleFactory
    {
        return SaleFactory::new();
    }

    protected function casts(): array
    {
        return [
            'sale_date' => 'date',
            'subtotal' => 'decimal:2',
            'discount' => 'decimal:2',
            'total' => 'decimal:2',
            'amount_tendered' => 'decimal:2',
            'change_due' => 'decimal:2',
            'confirmed_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Customer, $this>
     */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    /**
     * @return BelongsTo<Warehouse, $this>
     */
    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return HasMany<SaleDetail, $this>
     */
    public function details(): HasMany
    {
        return $this->hasMany(SaleDetail::class);
    }

    /**
     * @return HasMany<Payment, $this>
     */
    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    /**
     * @return HasOne<Credit, $this>
     */
    public function credit(): HasOne
    {
        return $this->hasOne(Credit::class);
    }

    /**
     * @return MorphMany<InventoryMovement, $this>
     */
    public function movements(): MorphMany
    {
        return $this->morphMany(InventoryMovement::class, 'reference');
    }
}
