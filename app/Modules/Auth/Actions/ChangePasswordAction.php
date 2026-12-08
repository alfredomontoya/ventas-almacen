<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ChangePasswordAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(User $user, string $password, Request $request): void
    {
        $user->update(['password' => Hash::make($password)]);
        $this->audit->handle('updated', 'profile', $user, null, ['password' => 'changed'], $request);
    }
}
