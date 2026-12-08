<?php

namespace App\Modules\Credits\Policies;

use App\Modules\Auth\Models\User;

class CreditPaymentPolicy
{
    public function confirm(User $user): bool
    {
        return $user->can('credits.confirm');
    }

    public function reverse(User $user): bool
    {
        return $user->can('credits.reverse');
    }
}
