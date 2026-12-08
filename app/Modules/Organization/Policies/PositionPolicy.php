<?php

namespace App\Modules\Organization\Policies;

use App\Modules\Auth\Models\User;

class PositionPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('positions.view');
    }

    public function create(User $user): bool
    {
        return $user->can('positions.create');
    }

    public function update(User $user): bool
    {
        return $user->can('positions.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('positions.toggle');
    }
}
