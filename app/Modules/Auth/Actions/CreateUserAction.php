<?php

namespace App\Modules\Auth\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Auth\Models\User;
use App\Modules\Employees\Actions\CreateEmployeeAction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class CreateUserAction
{
    public function __construct(
        private readonly CreateEmployeeAction $createEmployee,
        private readonly LogAuditAction $audit,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data, Request $request): User
    {
        return DB::transaction(function () use ($data, $request): User {
            $employeeId = $this->resolveEmployeeId($data, $request);
            $user = User::query()->create([
                'name' => $data['name'],
                'username' => $data['username'],
                'email' => $data['email'],
                'password' => Hash::make($data['password']),
                'employee_id' => $employeeId,
                'active' => $data['active'] ?? true,
                'theme' => 'system',
            ]);
            $user->syncRoles([$data['role']]);
            $this->audit->handle('created', 'users', $user, null, $user->toArray(), $request);

            return $user;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function resolveEmployeeId(array $data, Request $request): ?int
    {
        if (! empty($data['employee_id'])) {
            return (int) $data['employee_id'];
        }

        if (empty($data['employee'])) {
            return null;
        }

        return $this->createEmployee->handle($data['employee'], $request)->id;
    }
}
