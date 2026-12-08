<?php

namespace App\Modules\Catalog\Models;

use Database\Factories\Modules\Catalog\Models\ComboItemFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['combo_id', 'product_id', 'quantity'])]
class ComboItem extends Model
{
    /** @use HasFactory<ComboItemFactory> */
    use HasFactory;

    protected static function newFactory(): ComboItemFactory
    {
        return ComboItemFactory::new();
    }

    protected function casts(): array
    {
        return ['quantity' => 'integer'];
    }

    /**
     * @return BelongsTo<Combo, $this>
     */
    public function combo(): BelongsTo
    {
        return $this->belongsTo(Combo::class);
    }

    /**
     * @return BelongsTo<Product, $this>
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
