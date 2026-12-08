<?php

namespace App\Modules\Employees\Http\Requests;

use App\Modules\Employees\Models\Employee;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEmployeeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Employee::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return $this->employeeRules();
    }

    /**
     * @return array<string, mixed>
     */
    protected function employeeRules(?Employee $employee = null): array
    {
        $ignore = $employee?->id;

        return [
            'code' => ['required', 'string', 'max:30', Rule::unique('employees', 'code')->ignore($ignore)],
            'ci' => ['nullable', 'string', 'max:20', Rule::unique('employees', 'ci')->ignore($ignore)],
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'birth_date' => ['nullable', 'date'],
            'address' => ['nullable', 'string', 'max:1000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('employees', 'email')->ignore($ignore)],
            'hire_date' => ['nullable', 'date'],
            'area_id' => ['nullable', 'integer', Rule::exists('areas', 'id')],
            'position_id' => ['nullable', 'integer', Rule::exists('positions', 'id')],
            'notes' => ['nullable', 'string', 'max:1000'],
            'active' => ['boolean'],
        ];
    }
}
