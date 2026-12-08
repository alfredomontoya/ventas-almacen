<?php

namespace App\Modules\Auth\Http\Requests;

use App\Modules\Auth\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', User::class) ?? false;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'employee_id' => $this->input('employee_id') ?: null,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $rules = [
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:100', Rule::unique('users', 'username')],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'confirmed', Password::defaults()],
            'role' => ['required', 'string', Rule::exists('roles', 'name')],
            'active' => ['boolean'],
            'employee_id' => ['nullable', 'integer', Rule::exists('employees', 'id')->whereNull('deleted_at'), Rule::unique('users', 'employee_id')],
            'employee' => ['nullable', 'array'],
        ];

        if (! $this->filled('employee.first_name') && ! $this->filled('employee.last_name')) {
            return $rules;
        }

        $rules['employee.code'] = ['required', 'string', 'max:30', Rule::unique('employees', 'code')];
        $rules['employee.ci'] = ['nullable', 'string', 'max:20', Rule::unique('employees', 'ci')];
        $rules['employee.first_name'] = ['required', 'string', 'max:100'];
        $rules['employee.last_name'] = ['required', 'string', 'max:100'];
        $rules['employee.email'] = ['nullable', 'email', 'max:255', Rule::unique('employees', 'email')];
        $rules['employee.phone'] = ['nullable', 'string', 'max:30'];
        $rules['employee.area_id'] = ['nullable', 'integer', Rule::exists('areas', 'id')];
        $rules['employee.position_id'] = ['nullable', 'integer', Rule::exists('positions', 'id')];
        $rules['employee.active'] = ['boolean'];

        return $rules;
    }
}
