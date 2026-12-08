<?php

namespace App\Modules\Auth\Policies;

use App\Modules\Auth\Models\Role;
use App\Modules\Auth\Models\User;

class RolePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('roles.view');
    }

    public function create(User $user): bool
    {
        return $user->can('roles.create');
    }

    public function update(User $user): bool
    {
        return $user->can('roles.edit');
    }

    public function delete(User $user, Role $role): bool
    {
        return $user->can('roles.delete') && $role->name !== 'Superadministrador';
    }
}
