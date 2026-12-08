<?php

namespace App\Modules\Warehouses\Policies;

use App\Modules\Auth\Models\User;

class WarehousePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('warehouses.view');
    }

    public function create(User $user): bool
    {
        return $user->can('warehouses.create');
    }

    public function update(User $user): bool
    {
        return $user->can('warehouses.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('warehouses.toggle');
    }
}
