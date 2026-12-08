<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Employees\Models\Employee;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EmployeeManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_admin_can_create_employee(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        $response = $this->actingAs($admin)->post(route('employees.store'), [
            'code' => 'EMP-001',
            'ci' => '12345',
            'first_name' => 'Ana',
            'last_name' => 'Pérez',
            'email' => 'ana@test.com',
            'active' => true,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('employees', ['code' => 'EMP-001', 'email' => 'ana@test.com']);
    }

    public function test_admin_can_toggle_employee(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');
        $employee = Employee::factory()->create(['active' => true]);

        $this->actingAs($admin)->patch(route('employees.toggle', $employee))->assertRedirect();
        $this->assertFalse($employee->fresh()->active);
    }
}
