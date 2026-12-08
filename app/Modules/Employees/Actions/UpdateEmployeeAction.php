<?php

namespace App\Modules\Employees\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Employees\Models\Employee;
use Illuminate\Http\Request;

class UpdateEmployeeAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(Employee $employee, array $data, Request $request): Employee
    {
        $old = $employee->toArray();
        $employee->update($data);
        $this->audit->handle('updated', 'employees', $employee, $old, $employee->fresh()->toArray(), $request);

        return $employee;
    }
}
