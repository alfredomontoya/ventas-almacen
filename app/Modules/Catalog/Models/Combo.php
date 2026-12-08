<?php

namespace App\Modules\Catalog\Models;

use Database\Factories\Modules\Catalog\Models\ComboFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'description', 'image_path', 'price', 'active'])]
class Combo extends Model
{
    /** @use HasFactory<ComboFactory> */
    use HasFactory;

    protected static function newFactory(): ComboFactory
    {
        return ComboFactory::new();
    }

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'active' => 'boolean',
        ];
    }

    /**
     * @return HasMany<ComboItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(ComboItem::class);
    }

    /**
     * @return BelongsToMany<Product, $this>
     */
    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'combo_items')->withPivot('quantity');
    }
}
