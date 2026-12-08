<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\User;
use Illuminate\Http\Request;

class UpdateProfileAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array{name:string,username:string,email:string}  $data
     */
    public function handle(User $user, array $data, Request $request): User
    {
        $old = $user->only(['name', 'username', 'email']);
        $user->fill($data);

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();
        $this->audit->handle('updated', 'profile', $user, $old, $user->only(array_keys($old)), $request);

        return $user;
    }
}
