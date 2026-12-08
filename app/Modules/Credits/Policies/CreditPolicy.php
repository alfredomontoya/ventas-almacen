<?php

namespace App\Modules\Credits\Policies;

use App\Modules\Auth\Models\User;

class CreditPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('credits.view');
    }

    public function view(User $user): bool
    {
        return $user->can('credits.view');
    }

    public function report(User $user): bool
    {
        return $user->can('credits.report');
    }

    public function pay(User $user): bool
    {
        return $user->can('credits.pay');
    }

    public function confirm(User $user): bool
    {
        return $user->can('credits.confirm');
    }

    public function reverse(User $user): bool
    {
        return $user->can('credits.reverse');
    }
}
