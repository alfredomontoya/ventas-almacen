<?php

namespace App\Modules\Organization\Policies;

use App\Modules\Auth\Models\User;

class AreaPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('areas.view');
    }

    public function create(User $user): bool
    {
        return $user->can('areas.create');
    }

    public function update(User $user): bool
    {
        return $user->can('areas.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('areas.toggle');
    }
}
