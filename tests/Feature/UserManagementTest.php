<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_admin_can_create_user(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        $response = $this->actingAs($admin)->post(route('users.store'), [
            'name' => 'Nuevo Usuario',
            'username' => 'nuevo',
            'email' => 'nuevo@test.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'role' => 'Vendedor',
            'active' => true,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('users', ['username' => 'nuevo', 'email' => 'nuevo@test.com']);
    }

    public function test_user_cannot_deactivate_self(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        $response = $this->actingAs($admin)->patch(route('users.toggle', $admin));

        $response->assertSessionHasErrors('user');
        $this->assertTrue($admin->fresh()->active);
    }
}
