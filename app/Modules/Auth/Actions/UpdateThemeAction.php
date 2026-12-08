<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Auth\Models\User;
use Illuminate\Http\Request;

class UpdateThemeAction
{
    public function handle(User $user, string $theme, Request $request): User
    {
        $user->update(['theme' => $theme]);

        return $user;
    }
}
