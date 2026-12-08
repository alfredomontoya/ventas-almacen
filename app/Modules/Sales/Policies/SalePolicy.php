<?php

namespace App\Modules\Sales\Policies;

use App\Modules\Auth\Models\User;

class SalePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('sales.view');
    }

    public function view(User $user): bool
    {
        return $user->can('sales.view');
    }

    public function create(User $user): bool
    {
        return $user->can('sales.create');
    }

    public function cancel(User $user): bool
    {
        return $user->can('sales.cancel');
    }
}
