<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ToggleUserActiveAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(User $user, Request $request): User
    {
        if ($request->user()?->is($user)) {
            throw ValidationException::withMessages(['user' => 'No puedes desactivar tu propio usuario.']);
        }

        $old = ['active' => $user->active];
        $user->update(['active' => ! $user->active]);
        $this->audit->handle('toggled', 'users', $user, $old, ['active' => $user->active], $request);

        return $user;
    }
}
