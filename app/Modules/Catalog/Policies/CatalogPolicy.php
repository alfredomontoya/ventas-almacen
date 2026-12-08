<?php

namespace App\Modules\Catalog\Policies;

use App\Modules\Auth\Models\User;

abstract class CatalogPolicy
{
    abstract protected function module(): string;

    public function viewAny(User $user): bool
    {
        return $user->can($this->module().'.view');
    }

    public function create(User $user): bool
    {
        return $user->can($this->module().'.create');
    }

    public function update(User $user): bool
    {
        return $user->can($this->module().'.edit');
    }

    public function toggle(User $user): bool
    {
        return $user->can($this->module().'.toggle');
    }
}
