<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\Product;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ComboCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_superadmin_can_create_combo_with_components(): void
    {
        $products = Product::factory()->count(2)->create();

        $this->actingAs($this->admin())
            ->post(route('combos.store'), [
                'name' => 'Set delantero',
                'description' => 'Dos llantas',
                'price' => '250.00',
                'active' => true,
                'items' => [
                    ['product_id' => $products[0]->id, 'quantity' => 1],
                    ['product_id' => $products[1]->id, 'quantity' => 2],
                ],
            ])
            ->assertRedirect();

        $combo = Combo::query()->where('name', 'Set delantero')->firstOrFail();
        $this->assertDatabaseHas('combo_items', ['combo_id' => $combo->id, 'product_id' => $products[1]->id, 'quantity' => 2]);
        $this->assertSame(2, $combo->items()->count());
    }

    public function test_combo_update_replaces_components(): void
    {
        $combo = Combo::factory()->create();
        $oldProduct = Product::factory()->create();
        $newProduct = Product::factory()->create();
        $combo->items()->create(['product_id' => $oldProduct->id, 'quantity' => 1]);

        $this->actingAs($this->admin())
            ->put(route('combos.update', $combo), [
                'name' => $combo->name,
                'price' => '200.00',
                'items' => [['product_id' => $newProduct->id, 'quantity' => 3]],
            ])
            ->assertRedirect();

        $this->assertDatabaseMissing('combo_items', ['combo_id' => $combo->id, 'product_id' => $oldProduct->id]);
        $this->assertDatabaseHas('combo_items', ['combo_id' => $combo->id, 'product_id' => $newProduct->id, 'quantity' => 3]);
    }

    public function test_combo_requires_at_least_one_component(): void
    {
        $this->actingAs($this->admin())
            ->post(route('combos.store'), ['name' => 'Combo vacío', 'price' => '100.00', 'items' => []])
            ->assertSessionHasErrors('items');
    }

    public function test_user_without_permission_cannot_create_combo(): void
    {
        $this->actingAs(User::factory()->create())
            ->post(route('combos.store'), ['name' => 'Combo', 'price' => '100.00'])
            ->assertForbidden();
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
