<?php

namespace App\Modules\Catalog\Policies;

class VehicleTypePolicy extends CatalogPolicy
{
    protected function module(): string
    {
        return 'vehicle_types';
    }
}
