<?php

namespace App\Modules\Inventory\Policies;

use App\Modules\Auth\Models\User;

class KardexPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('kardex.view');
    }
}
