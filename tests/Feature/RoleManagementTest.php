<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_superadmin_can_create_role(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        $response = $this->actingAs($admin)->post(route('roles.store'), [
            'name' => 'Operador',
            'permissions' => ['dashboard.view', 'profile.view'],
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('roles', ['name' => 'Operador']);
    }

    public function test_user_without_permission_cannot_view_roles(): void
    {
        $user = User::factory()->create();
        $user->assignRole('Vendedor');

        $this->actingAs($user)->get(route('roles.index'))->assertForbidden();
    }
}
