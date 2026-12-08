<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class DeleteRoleAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(Role $role, Request $request): void
    {
        if ($role->name === 'Superadministrador') {
            throw ValidationException::withMessages(['role' => 'No se puede eliminar el rol Superadministrador.']);
        }

        $this->audit->handle('deleted', 'roles', $role, ['name' => $role->name], null, $request);
        $role->delete();
    }
}
