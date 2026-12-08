<?php

namespace App\Modules\Catalog\Policies;

class CategoryPolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'categories';
    }
}
