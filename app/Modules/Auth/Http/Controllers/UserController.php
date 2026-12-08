<?php

namespace App\Modules\Auth\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Auth\Actions\CreateUserAction;
use App\Modules\Auth\Actions\ToggleUserActiveAction;
use App\Modules\Auth\Actions\UpdateUserAction;
use App\Modules\Auth\Http\Requests\StoreUserRequest;
use App\Modules\Auth\Http\Requests\UpdateUserRequest;
use App\Modules\Auth\Models\Role;
use App\Modules\Auth\Models\User;
use App\Modules\Employees\Models\Employee;
use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', User::class);

        $users = $this->applyTableSort(
            User::query()->with(['employee', 'roles']),
            $request,
            [
                'name' => 'name',
                'username' => 'username',
                'email' => 'email',
                'active' => 'active',
            ]
        )
            ->paginate($this->tablePerPage($request))
            ->withQueryString()
            ->through(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'active' => $user->active,
                'role' => $user->getRoleNames()->first(),
                'employee' => $user->employee ? $user->employee->first_name.' '.$user->employee->last_name : null,
                'employee_id' => $user->employee_id,
            ]);

        return Inertia::render('Users/Index', [
            'users' => $users,
            'roles' => Role::query()->orderBy('name')->pluck('name'),
            'employees' => $this->availableEmployees(),
            'areas' => Area::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
            'positions' => Position::query()->where('active', true)->orderBy('name')->get(['id', 'name', 'area_id']),
        ]);
    }

    public function store(StoreUserRequest $request, CreateUserAction $action): RedirectResponse
    {
        $action->handle($request->validated(), $request);

        return back()->with('success', 'Usuario creado.');
    }

    public function update(UpdateUserRequest $request, User $user, UpdateUserAction $action): RedirectResponse
    {
        $action->handle($user, $request->validated(), $request);

        return back()->with('success', 'Usuario actualizado.');
    }

    public function toggle(Request $request, User $user, ToggleUserActiveAction $action): RedirectResponse
    {
        $this->authorize('toggle', $user);
        $action->handle($user, $request);

        return back()->with('success', 'Estado de usuario actualizado.');
    }

    /**
     * @return Collection<int, array{id:int,name:string}>
     */
    private function availableEmployees()
    {
        return Employee::query()
            ->where('active', true)
            ->whereDoesntHave('user')
            ->orderBy('first_name')
            ->get(['id', 'first_name', 'last_name'])
            ->map(fn (Employee $employee) => [
                'id' => $employee->id,
                'name' => $employee->first_name.' '.$employee->last_name,
            ]);
    }
}
