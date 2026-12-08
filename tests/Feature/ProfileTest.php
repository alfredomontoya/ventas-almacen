<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_user_can_update_profile(): void
    {
        $user = User::factory()->create();
        $user->assignRole('Vendedor');

        $response = $this->actingAs($user)->put(route('profile.update'), [
            'name' => 'Nombre Actualizado',
            'username' => 'nuevo_usuario',
            'email' => 'nuevo@example.com',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('users', ['id' => $user->id, 'username' => 'nuevo_usuario']);
    }

    public function test_user_can_update_theme(): void
    {
        $user = User::factory()->create();
        $user->assignRole('Vendedor');

        $this->actingAs($user)->put(route('profile.theme'), ['theme' => 'dark'])->assertRedirect();
        $this->assertSame('dark', $user->fresh()->theme);
    }

    public function test_user_can_change_password(): void
    {
        $user = User::factory()->create(['password' => 'oldpassword']);
        $user->assignRole('Vendedor');

        $this->actingAs($user)->put(route('profile.password'), [
            'current_password' => 'oldpassword',
            'password' => 'newpassword',
            'password_confirmation' => 'newpassword',
        ])->assertRedirect();

        $this->assertTrue(Hash::check('newpassword', $user->fresh()->password));
    }
}
