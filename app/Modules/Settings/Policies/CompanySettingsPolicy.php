<?php

namespace App\Modules\Settings\Policies;

use App\Modules\Auth\Models\User;

class CompanySettingsPolicy
{
    public function view(User $user): bool
    {
        return $user->can('settings.view');
    }

    public function update(User $user): bool
    {
        return $user->can('settings.edit');
    }
}
