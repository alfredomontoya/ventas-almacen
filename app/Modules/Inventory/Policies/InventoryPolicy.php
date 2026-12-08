<?php

namespace App\Modules\Inventory\Policies;

use App\Modules\Auth\Models\User;

class InventoryPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('inventory.view');
    }

    public function adjust(User $user): bool
    {
        return $user->can('inventory.adjust');
    }

    public function transfer(User $user): bool
    {
        return $user->can('inventory.transfer');
    }
}
