<?php

namespace App\Modules\Catalog\Policies;

class ServicePolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'services';
    }
}
