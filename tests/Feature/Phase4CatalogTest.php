<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Customers\Models\Customer;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class Phase4CatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        Storage::fake('public');
    }

    public function test_superadmin_can_create_update_and_toggle_customer_with_photo(): void
    {
        $this->actingAs($this->admin())
            ->post(route('customers.store'), $this->customerPayload([
                'photo' => UploadedFile::fake()->image('cliente.png'),
            ]))
            ->assertRedirect();

        $customer = Customer::query()->where('document_number', 'DOC-001')->firstOrFail();
        $this->assertNotNull($customer->photo_path);
        Storage::disk('public')->assertExists($customer->photo_path);

        $this->actingAs($this->admin())
            ->put(route('customers.update', $customer), $this->customerPayload([
                'name' => 'Cliente Actualizado',
                'photo' => UploadedFile::fake()->image('nuevo.png'),
            ]))
            ->assertRedirect();

        $this->assertDatabaseHas('customers', ['id' => $customer->id, 'name' => 'Cliente Actualizado']);
        $this->assertNotSame($customer->photo_path, $customer->fresh()->photo_path);

        $this->actingAs($this->admin())
            ->patch(route('customers.toggle', $customer))
            ->assertRedirect();

        $this->assertDatabaseHas('customers', ['id' => $customer->id, 'active' => false]);
    }

    public function test_customer_validation_rejects_duplicate_document_and_nit(): void
    {
        Customer::factory()->create([
            'document_type' => 'CI',
            'document_number' => 'DOC-001',
            'nit' => 'NIT-001',
        ]);

        $this->actingAs($this->admin())
            ->post(route('customers.store'), $this->customerPayload())
            ->assertSessionHasErrors(['document_number', 'nit']);
    }

    public function test_supplier_and_warehouse_crud_enforces_unique_values_and_single_default(): void
    {
        $this->actingAs($this->admin())
            ->post(route('suppliers.store'), [
                'name' => 'Proveedor Principal',
                'nit' => 'NIT-SUP-1',
                'phone' => '70000000',
                'active' => true,
            ])
            ->assertRedirect();

        $this->actingAs($this->admin())
            ->post(route('suppliers.store'), [
                'name' => 'Otro Proveedor',
                'nit' => 'NIT-SUP-1',
                'active' => true,
            ])
            ->assertSessionHasErrors('nit');

        $this->actingAs($this->admin())
            ->post(route('warehouses.store'), ['code' => 'ALM-1', 'name' => 'Principal', 'is_default' => true, 'active' => true])
            ->assertRedirect();
        $this->actingAs($this->admin())
            ->post(route('warehouses.store'), ['code' => 'ALM-2', 'name' => 'Secundario', 'is_default' => true, 'active' => true])
            ->assertRedirect();

        $this->assertDatabaseHas('warehouses', ['code' => 'ALM-1', 'is_default' => false]);
        $this->assertDatabaseHas('warehouses', ['code' => 'ALM-2', 'is_default' => true]);

        $this->actingAs($this->admin())
            ->post(route('warehouses.store'), ['code' => 'ALM-2', 'name' => 'Principal', 'active' => true])
            ->assertSessionHasErrors(['code', 'name']);
    }

    public function test_user_without_permission_cannot_manage_phase4_catalogs(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('customers.index'))
            ->assertForbidden();

        $this->actingAs(User::factory()->create())
            ->post(route('suppliers.store'), ['name' => 'Proveedor', 'nit' => 'NIT-X', 'active' => true])
            ->assertForbidden();

        $this->actingAs(User::factory()->create())
            ->get(route('warehouses.index'))
            ->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function customerPayload(array $overrides = []): array
    {
        return array_merge([
            'document_type' => 'CI',
            'document_number' => 'DOC-001',
            'nit' => 'NIT-001',
            'name' => 'Cliente Prueba',
            'business_name' => null,
            'address' => 'Av. Bolivia',
            'phone' => '70000000',
            'email' => 'cliente@example.com',
            'notes' => null,
            'active' => true,
        ], $overrides);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
