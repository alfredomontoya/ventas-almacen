<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrganizationManagementTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        $this->admin = User::factory()->create();
        $this->admin->assignRole('Superadministrador');
    }

    public function test_can_create_area(): void
    {
        $response = $this->actingAs($this->admin)->post(route('areas.store'), [
            'name' => 'Ventas',
            'description' => 'Área comercial',
            'active' => true,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('areas', ['name' => 'Ventas']);
    }

    public function test_can_create_position(): void
    {
        $area = Area::factory()->create();

        $response = $this->actingAs($this->admin)->post(route('positions.store'), [
            'area_id' => $area->id,
            'name' => 'Vendedor',
            'description' => 'Atención al cliente',
            'active' => true,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('positions', ['name' => 'Vendedor', 'area_id' => $area->id]);
    }

    public function test_can_toggle_position(): void
    {
        $position = Position::factory()->create(['active' => true]);

        $this->actingAs($this->admin)->patch(route('positions.toggle', $position))->assertRedirect();
        $this->assertFalse($position->fresh()->active);
    }
}
