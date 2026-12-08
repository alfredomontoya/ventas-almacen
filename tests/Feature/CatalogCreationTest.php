<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Service;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Models\VehicleType;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CatalogCreationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_superadmin_can_create_and_toggle_category_with_image(): void
    {
        Storage::fake('public');

        $this->actingAs($this->admin())
            ->post(route('categories.store'), [
                'name' => 'Llantas',
                'description' => 'Neumáticos',
                'active' => true,
                'image' => UploadedFile::fake()->image('llantas.jpg'),
            ])
            ->assertRedirect();

        $category = Category::query()->where('name', 'Llantas')->firstOrFail();
        $this->assertNotNull($category->image_path);
        Storage::disk('public')->assertExists($category->image_path);

        $this->actingAs($this->admin())
            ->patch(route('categories.toggle', $category))
            ->assertRedirect();

        $this->assertDatabaseHas('categories', ['id' => $category->id, 'active' => false]);
    }

    public function test_user_without_permission_cannot_create_category(): void
    {
        $this->actingAs(User::factory()->create())
            ->post(route('categories.store'), ['name' => 'Llantas'])
            ->assertForbidden();

        $this->assertDatabaseMissing('categories', ['name' => 'Llantas']);
    }

    public function test_category_name_is_unique(): void
    {
        Category::factory()->create(['name' => 'Llantas']);

        $this->actingAs($this->admin())
            ->post(route('categories.store'), ['name' => 'Llantas'])
            ->assertSessionHasErrors('name');
    }

    public function test_subcategory_name_is_unique_within_category(): void
    {
        $category = Category::factory()->create();
        Subcategory::factory()->create(['category_id' => $category->id, 'name' => 'Automóviles']);

        $this->actingAs($this->admin())
            ->post(route('subcategories.store'), [
                'category_id' => $category->id,
                'name' => 'Automóviles',
            ])
            ->assertSessionHasErrors('name');
    }

    public function test_superadmin_can_create_brands_vehicle_types_and_services(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)->post(route('brands.store'), ['name' => 'Michelin'])->assertRedirect();
        $this->actingAs($admin)->post(route('vehicle-types.store'), ['name' => 'Automóvil'])->assertRedirect();
        $this->actingAs($admin)->post(route('services.store'), [
            'name' => 'Alineación',
            'price' => '80.00',
            'duration_minutes' => 45,
        ])->assertRedirect();

        $this->assertDatabaseHas('brands', ['name' => 'Michelin']);
        $this->assertDatabaseHas('vehicle_types', ['name' => 'Automóvil']);
        $this->assertDatabaseHas('services', ['name' => 'Alineación', 'price' => '80.00']);

        $this->assertTrue(Brand::query()->where('name', 'Michelin')->exists());
        $this->assertTrue(VehicleType::query()->where('name', 'Automóvil')->exists());
        $this->assertTrue(Service::query()->where('name', 'Alineación')->exists());
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
