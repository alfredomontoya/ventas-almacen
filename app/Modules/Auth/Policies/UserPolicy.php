<?php

namespace App\Modules\Auth\Policies;

use App\Modules\Auth\Models\User;

class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('users.view');
    }

    public function create(User $user): bool
    {
        return $user->can('users.create');
    }

    public function update(User $user): bool
    {
        return $user->can('users.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('users.toggle');
    }
}
