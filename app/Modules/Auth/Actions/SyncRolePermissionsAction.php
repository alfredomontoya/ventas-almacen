<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\Role;
use Illuminate\Http\Request;

class SyncRolePermissionsAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  list<string>  $permissions
     */
    public function handle(Role $role, array $permissions, Request $request): Role
    {
        $old = $role->permissionNames();
        $role->syncPermissions($permissions);

        $this->audit->handle('updated', 'roles', $role, [
            'permissions' => $old,
        ], [
            'permissions' => $role->fresh()->permissionNames(),
        ], $request);

        return $role;
    }
}
