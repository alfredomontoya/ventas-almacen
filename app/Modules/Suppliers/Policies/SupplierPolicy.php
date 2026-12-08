<?php

namespace App\Modules\Suppliers\Policies;

use App\Modules\Auth\Models\User;

class SupplierPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('suppliers.view');
    }

    public function create(User $user): bool
    {
        return $user->can('suppliers.create');
    }

    public function update(User $user): bool
    {
        return $user->can('suppliers.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('suppliers.toggle');
    }
}
