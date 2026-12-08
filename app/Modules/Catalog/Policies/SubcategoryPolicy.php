<?php

namespace App\Modules\Catalog\Policies;

class SubcategoryPolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'subcategories';
    }
}
