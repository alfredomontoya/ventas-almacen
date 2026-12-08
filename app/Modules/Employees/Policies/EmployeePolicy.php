<?php

namespace App\Modules\Employees\Policies;

use App\Modules\Auth\Models\User;

class EmployeePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('employees.view');
    }

    public function create(User $user): bool
    {
        return $user->can('employees.create');
    }

    public function update(User $user): bool
    {
        return $user->can('employees.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can('employees.toggle');
    }
}
