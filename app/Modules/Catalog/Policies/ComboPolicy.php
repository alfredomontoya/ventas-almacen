<?php

namespace App\Modules\Catalog\Policies;

class ComboPolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'combos';
    }
}
