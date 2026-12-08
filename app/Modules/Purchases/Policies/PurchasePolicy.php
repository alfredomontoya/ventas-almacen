<?php

namespace App\Modules\Purchases\Policies;

use App\Modules\Auth\Models\User;

class PurchasePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('purchases.view');
    }

    public function view(User $user): bool
    {
        return $user->can('purchases.view');
    }

    public function create(User $user): bool
    {
        return $user->can('purchases.create');
    }

    public function update(User $user): bool
    {
        return $user->can('purchases.edit');
    }

    public function confirm(User $user): bool
    {
        return $user->can('purchases.confirm');
    }
}
