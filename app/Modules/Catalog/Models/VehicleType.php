<?php

namespace App\Modules\Catalog\Models;

use Database\Factories\Modules\Catalog\Models\VehicleTypeFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[Fillable(['name', 'description', 'active'])]
class VehicleType extends Model
{
    /** @use HasFactory<VehicleTypeFactory> */
    use HasFactory;

    protected static function newFactory(): VehicleTypeFactory
    {
        return VehicleTypeFactory::new();
    }

    protected function casts(): array
    {
        return ['active' => 'boolean'];
    }

    /**
     * @return BelongsToMany<Product, $this>
     */
    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'product_vehicle_type');
    }
}
