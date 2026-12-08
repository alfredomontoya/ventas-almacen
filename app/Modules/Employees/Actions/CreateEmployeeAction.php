<?php

namespace App\Modules\Employees\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Employees\Models\Employee;
use Illuminate\Http\Request;

class CreateEmployeeAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data, Request $request): Employee
    {
        $employee = Employee::query()->create($data);
        $this->audit->handle('created', 'employees', $employee, null, $employee->toArray(), $request);

        return $employee;
    }
}
