<?php

namespace App\Modules\Employees\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Employees\Actions\CreateEmployeeAction;
use App\Modules\Employees\Actions\ToggleEmployeeActiveAction;
use App\Modules\Employees\Actions\UpdateEmployeeAction;
use App\Modules\Employees\Http\Requests\StoreEmployeeRequest;
use App\Modules\Employees\Http\Requests\UpdateEmployeeRequest;
use App\Modules\Employees\Models\Employee;
use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Employee::class);

        return Inertia::render('Employees/Index', [
            'employees' => $this->applyTableSort(
                Employee::query()->with(['area', 'position']),
                $request,
                [
                    'code' => 'code',
                    'name' => 'first_name',
                    'email' => 'email',
                    'active' => 'active',
                ]
            )->paginate($this->tablePerPage($request))->withQueryString()->through(fn (Employee $employee) => [
                'id' => $employee->id,
                'code' => $employee->code,
                'ci' => $employee->ci,
                'first_name' => $employee->first_name,
                'last_name' => $employee->last_name,
                'email' => $employee->email,
                'phone' => $employee->phone,
                'active' => $employee->active,
                'area_id' => $employee->area_id,
                'position_id' => $employee->position_id,
                'area' => $employee->area?->name,
                'position' => $employee->position?->name,
            ]),
            'areas' => Area::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
            'positions' => Position::query()->where('active', true)->orderBy('name')->get(['id', 'name', 'area_id']),
        ]);
    }

    public function store(StoreEmployeeRequest $request, CreateEmployeeAction $action): RedirectResponse
    {
        $action->handle($request->validated(), $request);

        return back()->with('success', 'Empleado creado.');
    }

    public function update(UpdateEmployeeRequest $request, Employee $employee, UpdateEmployeeAction $action): RedirectResponse
    {
        $action->handle($employee, $request->validated(), $request);

        return back()->with('success', 'Empleado actualizado.');
    }

    public function toggle(Request $request, Employee $employee, ToggleEmployeeActiveAction $action): RedirectResponse
    {
        $this->authorize('toggle', $employee);
        $action->handle($employee, $request);

        return back()->with('success', 'Estado de empleado actualizado.');
    }
}
