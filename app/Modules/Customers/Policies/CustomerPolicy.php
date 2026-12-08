<?php

namespace App\Modules\Customers\Policies;

use App\Modules\Auth\Models\User;

class CustomerPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('customers.view');
    }

    public function create(User $user): bool
    {
        return $user->can('customers.create');
    }

    public function update(User $user): bool
    {
        return $user->can('customers.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('customers.toggle');
    }
}
