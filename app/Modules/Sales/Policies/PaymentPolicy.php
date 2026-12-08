<?php

namespace App\Modules\Sales\Policies;

use App\Modules\Auth\Models\User;

class PaymentPolicy
{
    public function confirm(User $user): bool
    {
        return $user->can('payments.confirm');
    }

    public function reverse(User $user): bool
    {
        return $user->can('payments.reverse');
    }
}
