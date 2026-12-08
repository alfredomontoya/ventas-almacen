<?php

namespace App\Modules\Auth\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Auth\Actions\CreateRoleAction;
use App\Modules\Auth\Actions\DeleteRoleAction;
use App\Modules\Auth\Actions\SyncRolePermissionsAction;
use App\Modules\Auth\Http\Requests\StoreRoleRequest;
use App\Modules\Auth\Http\Requests\UpdateRoleRequest;
use App\Modules\Auth\Models\Role;
use App\Modules\Auth\Services\PermissionCatalog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RoleController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Role::class);

        return Inertia::render('Roles/Index', [
            'roles' => Role::query()->withCount('permissions')->withCount('users')->orderBy('name')->get()
                ->map(fn (Role $role) => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'permissions_count' => $role->permissions_count,
                    'users_count' => $role->users_count,
                    'permissions' => $role->permissionNames(),
                ]),
            'permissionGroups' => PermissionCatalog::modules(),
        ]);
    }

    public function store(StoreRoleRequest $request, CreateRoleAction $action): RedirectResponse
    {
        $action->handle($request->validated(), $request);

        return back()->with('success', 'Rol creado.');
    }

    public function update(UpdateRoleRequest $request, Role $role, SyncRolePermissionsAction $action): RedirectResponse
    {
        $old = ['name' => $role->name, 'permissions' => $role->permissionNames()];
        $role->update(['name' => $request->string('name')->toString()]);
        $action->handle($role, $request->validated('permissions'), $request);

        return back()->with('success', 'Rol actualizado.');
    }

    public function destroy(Request $request, Role $role, DeleteRoleAction $action): RedirectResponse
    {
        $this->authorize('delete', $role);
        $action->handle($role, $request);

        return back()->with('success', 'Rol eliminado.');
    }
}
