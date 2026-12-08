<?php

namespace App\Providers;

use App\Modules\Auth\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Gate::before(fn (User $user, string $ability): ?bool => $user->hasRole('Superadministrador') ? true : null);
    }
}
