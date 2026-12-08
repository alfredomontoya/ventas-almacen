<?php

namespace App\Modules\Employees\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Employees\Models\Employee;
use Illuminate\Http\Request;

class ToggleEmployeeActiveAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(Employee $employee, Request $request): Employee
    {
        $old = ['active' => $employee->active];
        $employee->update(['active' => ! $employee->active]);
        $this->audit->handle('toggled', 'employees', $employee, $old, ['active' => $employee->active], $request);

        return $employee;
    }
}
