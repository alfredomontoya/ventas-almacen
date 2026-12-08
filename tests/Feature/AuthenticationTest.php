<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');
        $response->assertOk();
    }

    public function test_user_can_authenticate_with_username(): void
    {
        $this->seed(RolePermissionSeeder::class);
        $user = User::factory()->create(['username' => 'admin1', 'password' => 'password']);

        $response = $this->post('/login', ['username' => 'admin1', 'password' => 'password']);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect(route('dashboard'));
    }

    public function test_inactive_user_cannot_authenticate(): void
    {
        $this->seed(RolePermissionSeeder::class);
        User::factory()->create(['username' => 'inactive', 'password' => 'password', 'active' => false]);

        $this->post('/login', ['username' => 'inactive', 'password' => 'password']);

        $this->assertGuest();
    }
}
