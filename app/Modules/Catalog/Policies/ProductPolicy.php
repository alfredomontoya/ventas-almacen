<?php

namespace App\Modules\Catalog\Policies;

class ProductPolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'products';
    }
}
