<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreateRoleAction
{
    public function __construct(
        private readonly LogAuditAction $audit,
        private readonly SyncRolePermissionsAction $syncPermissions,
    ) {}

    /**
     * @param  array{name:string,permissions:list<string>}  $data
     */
    public function handle(array $data, Request $request): Role
    {
        return DB::transaction(function () use ($data, $request): Role {
            $role = Role::query()->create(['name' => $data['name'], 'guard_name' => 'web']);
            $this->syncPermissions->handle($role, $data['permissions'], $request);
            $this->audit->handle('created', 'roles', $role, null, ['name' => $role->name], $request);

            return $role;
        });
    }
}
