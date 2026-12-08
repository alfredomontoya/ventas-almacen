<?php

namespace App\Modules\Catalog\Policies;

class BrandPolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'brands';
    }
}
