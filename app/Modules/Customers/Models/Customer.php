<?php

namespace App\Modules\Customers\Models;

use Database\Factories\Modules\Customers\Models\CustomerFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'document_type',
    'document_number',
    'nit',
    'name',
    'business_name',
    'address',
    'phone',
    'email',
    'photo_path',
    'notes',
    'active',
])]
class Customer extends Model
{
    /** @use HasFactory<CustomerFactory> */
    use HasFactory;

    protected static function newFactory(): CustomerFactory
    {
        return CustomerFactory::new();
    }

    protected function casts(): array
    {
        return ['active' => 'boolean'];
    }
}
