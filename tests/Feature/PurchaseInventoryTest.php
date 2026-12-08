<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Suppliers\Models\Supplier;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PurchaseInventoryTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_confirming_purchase_increments_inventory_once_and_records_kardex(): void
    {
        $supplier = Supplier::factory()->create();
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create();

        $this->actingAs($this->admin())
            ->post(route('purchases.store'), $this->purchasePayload($supplier, $warehouse, $product))
            ->assertRedirect();

        $purchase = Purchase::query()->firstOrFail();
        $this->assertSame('draft', $purchase->status);
        $this->assertSame('200.00', (string) $purchase->total);

        $this->actingAs($this->admin())
            ->patch(route('purchases.confirm', $purchase))
            ->assertRedirect();

        $this->assertDatabaseHas('purchases', ['id' => $purchase->id, 'status' => 'confirmed']);
        $this->assertDatabaseHas('inventory', [
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'quantity' => 10,
        ]);
        $this->assertDatabaseHas('inventory_movements', [
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'type' => 'purchase_in',
            'quantity' => 10,
            'balance_after' => 10,
        ]);

        $this->actingAs($this->admin())
            ->patch(route('purchases.confirm', $purchase))
            ->assertRedirect();

        $this->assertSame(1, InventoryMovement::query()->count());
        $this->assertSame(10, (int) Inventory::query()->firstOrFail()->quantity);
    }

    public function test_purchase_validation_rejects_duplicate_products_and_excess_discount(): void
    {
        $supplier = Supplier::factory()->create();
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create();

        $this->actingAs($this->admin())
            ->post(route('purchases.store'), $this->purchasePayload($supplier, $warehouse, $product, [
                'discount' => '300.00',
                'items' => [
                    ['product_id' => $product->id, 'quantity' => 2, 'unit_price' => '100.00'],
                    ['product_id' => $product->id, 'quantity' => 1, 'unit_price' => '50.00'],
                ],
            ]))
            ->assertSessionHasErrors(['discount', 'items']);
    }

    public function test_adjustments_and_transfers_keep_stock_and_kardex_consistent(): void
    {
        $product = Product::factory()->create(['minimum_stock' => 3]);
        $source = Warehouse::factory()->create();
        $destination = Warehouse::factory()->create();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('inventory.adjustments.store'), [
                'product_id' => $product->id,
                'warehouse_id' => $source->id,
                'quantity' => 20,
                'notes' => 'Compra inicial',
            ])
            ->assertRedirect();

        $this->actingAs($admin)
            ->post(route('inventory.transfers.store'), [
                'product_id' => $product->id,
                'warehouse_id' => $source->id,
                'destination_warehouse_id' => $destination->id,
                'quantity' => 5,
                'notes' => 'Traslado',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $source->id, 'quantity' => 15]);
        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $destination->id, 'quantity' => 5]);
        $this->assertSame(3, InventoryMovement::query()->count());

        $this->actingAs($admin)
            ->post(route('inventory.adjustments.store'), [
                'product_id' => $product->id,
                'warehouse_id' => $source->id,
                'quantity' => -100,
            ])
            ->assertStatus(422);

        $this->actingAs($admin)
            ->get(route('kardex.index', ['product_id' => $product->id]))
            ->assertOk();

        $this->assertSame(3, InventoryMovement::query()->count());
    }

    public function test_purchase_pages_expose_complete_editable_data(): void
    {
        $supplier = Supplier::factory()->create();
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('purchases.store'), $this->purchasePayload($supplier, $warehouse, $product))
            ->assertRedirect();

        $purchase = Purchase::query()->firstOrFail();

        $this->actingAs($admin)
            ->get(route('purchases.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Purchases/Index')
                ->where('purchases.data.0.id', $purchase->id)
                ->where('purchases.data.0.supplier_id', $supplier->id)
                ->where('purchases.data.0.warehouse_id', $warehouse->id)
                ->where('purchases.data.0.details.0.product_id', $product->id)
                ->where('purchases.data.0.details.0.sku', $product->sku));

        $this->actingAs($admin)
            ->get(route('purchases.show', $purchase))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Purchases/Show')
                ->where('purchase.id', $purchase->id)
                ->where('purchase.supplier_id', $supplier->id)
                ->where('purchase.details.0.product_id', $product->id));
    }

    public function test_user_without_permission_cannot_create_or_confirm_purchases(): void
    {
        $supplier = Supplier::factory()->create();
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create();
        $purchase = Purchase::factory()->create([
            'supplier_id' => $supplier->id,
            'warehouse_id' => $warehouse->id,
        ]);

        $this->actingAs(User::factory()->create())
            ->post(route('purchases.store'), $this->purchasePayload($supplier, $warehouse, $product))
            ->assertForbidden();

        $this->actingAs(User::factory()->create())
            ->patch(route('purchases.confirm', $purchase))
            ->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function purchasePayload(
        Supplier $supplier,
        Warehouse $warehouse,
        Product $product,
        array $overrides = []
    ): array {
        return array_merge([
            'supplier_id' => $supplier->id,
            'warehouse_id' => $warehouse->id,
            'purchase_date' => '2026-12-01',
            'invoice_number' => 'FAC-001',
            'notes' => null,
            'discount' => '0.00',
            'items' => [
                ['product_id' => $product->id, 'quantity' => 10, 'unit_price' => '20.00'],
            ],
        ], $overrides);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
