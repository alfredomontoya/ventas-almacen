<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use App\Modules\Catalog\Models\Product;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SaleManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_cash_sale_decrements_stock_and_creates_receipt(): void
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '100.00']);
        Inventory::factory()->create(['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 10]);
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'amount_tendered' => '250.00',
                'payments' => [['method' => 'cash', 'amount' => '200.00']],
            ]))
            ->assertRedirect();

        $sale = Sale::query()->firstOrFail();
        $this->assertSame('confirmed', $sale->status);
        $this->assertSame('200.00', (string) $sale->total);
        $this->assertSame('50.00', (string) $sale->change_due);
        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 8]);
        $this->assertDatabaseHas('inventory_movements', [
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'type' => 'sale_out',
            'quantity' => -2,
            'balance_after' => 8,
        ]);
        $this->assertDatabaseHas('payments', ['sale_id' => $sale->id, 'method' => 'cash', 'status' => 'confirmed']);

        $this->actingAs($admin)
            ->get(route('sales.receipt', $sale))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sales/Receipt')
                ->where('sale.number', $sale->number)
                ->where('sale.details.0.name', $product->name));

        $this->actingAs($admin)
            ->get(route('sales.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sales/Index')
                ->where('sales.data.0.id', $sale->id));

        $this->actingAs($admin)
            ->get(route('sales.show', $sale))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sales/Show')
                ->where('sale.id', $sale->id)
                ->where('sale.payments.0.method', 'cash'));
    }

    public function test_combo_sale_decrements_each_component_stock(): void
    {
        $warehouse = Warehouse::factory()->create();
        $first = Product::factory()->create();
        $second = Product::factory()->create();
        Inventory::factory()->create(['product_id' => $first->id, 'warehouse_id' => $warehouse->id, 'quantity' => 5]);
        Inventory::factory()->create(['product_id' => $second->id, 'warehouse_id' => $warehouse->id, 'quantity' => 6]);
        $combo = Combo::factory()->create(['price' => '150.00']);
        ComboItem::factory()->create(['combo_id' => $combo->id, 'product_id' => $first->id, 'quantity' => 1]);
        ComboItem::factory()->create(['combo_id' => $combo->id, 'product_id' => $second->id, 'quantity' => 2]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), [
                'warehouse_id' => $warehouse->id,
                'sale_date' => '2026-12-02',
                'discount' => '0',
                'amount_tendered' => '150.00',
                'items' => [['item_type' => 'combo', 'item_id' => $combo->id, 'quantity' => 1]],
                'payments' => [['method' => 'cash', 'amount' => '150.00']],
            ])->assertRedirect();

        $this->assertDatabaseHas('inventory', ['product_id' => $first->id, 'warehouse_id' => $warehouse->id, 'quantity' => 4]);
        $this->assertDatabaseHas('inventory', ['product_id' => $second->id, 'warehouse_id' => $warehouse->id, 'quantity' => 4]);
        $this->assertSame(2, InventoryMovement::query()->where('type', 'sale_out')->count());
    }

    public function test_sale_with_insufficient_stock_is_rejected_without_creating_records(): void
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '50.00']);
        Inventory::factory()->create(['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 1]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 2]],
                'payments' => [['method' => 'cash', 'amount' => '100.00']],
            ]))
            ->assertStatus(422);

        $this->assertSame(0, Sale::query()->count());
        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 1]);
    }

    public function test_qr_payment_requires_authorized_confirmation(): void
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '100.00']);
        Inventory::factory()->create(['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 5]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'amount_tendered' => '40.00',
                'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 1]],
                'payments' => [
                    ['method' => 'cash', 'amount' => '40.00'],
                    ['method' => 'qr', 'amount' => '60.00', 'reference' => 'QR-001'],
                ],
            ]))->assertRedirect();

        $payment = Payment::query()->where('method', 'qr')->firstOrFail();
        $this->assertSame('pending', $payment->status);

        $this->actingAs(User::factory()->create())
            ->patch(route('payments.confirm', $payment))
            ->assertForbidden();

        $this->actingAs($this->admin())
            ->patch(route('payments.confirm', $payment))
            ->assertRedirect();
        $this->assertDatabaseHas('payments', ['id' => $payment->id, 'status' => 'confirmed']);

        $this->actingAs($this->admin())
            ->patch(route('payments.confirm', $payment))
            ->assertStatus(409);
    }

    public function test_cancelling_sale_restores_stock_and_reverses_payments(): void
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '100.00']);
        Inventory::factory()->create(['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 10]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product))
            ->assertRedirect();

        $sale = Sale::query()->firstOrFail();
        $this->actingAs($this->admin())
            ->patch(route('sales.cancel', $sale))
            ->assertRedirect();

        $sale->refresh();
        $this->assertSame('cancelled', $sale->status);
        $this->assertNotNull($sale->cancelled_at);
        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 10]);
        $this->assertDatabaseHas('inventory_movements', ['type' => 'sale_return', 'quantity' => 2]);
        $this->assertDatabaseHas('payments', ['sale_id' => $sale->id, 'status' => 'reversed']);

        $this->actingAs($this->admin())
            ->patch(route('sales.cancel', $sale))
            ->assertStatus(409);
    }

    public function test_sale_validation_rejects_mismatched_payments_and_duplicate_items(): void
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '100.00']);
        Inventory::factory()->create(['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 10]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'payments' => [['method' => 'cash', 'amount' => '50.00']],
            ]))
            ->assertSessionHasErrors('payments');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'items' => [
                    ['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 1],
                    ['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 1],
                ],
                'payments' => [['method' => 'cash', 'amount' => '200.00']],
            ]))
            ->assertSessionHasErrors('items');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'payments' => [['method' => 'qr', 'amount' => '200.00', 'reference' => '']],
            ]))
            ->assertSessionHasErrors('payments.0.reference');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'amount_tendered' => '50.00',
            ]))
            ->assertSessionHasErrors('amount_tendered');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'discount' => '250.00',
                'payments' => [['method' => 'cash', 'amount' => '0']],
            ]))
            ->assertSessionHasErrors('discount');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, [
                'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 2, 'discount' => '250.00']],
                'payments' => [['method' => 'cash', 'amount' => '0']],
            ]))
            ->assertSessionHasErrors('items');
    }

    public function test_users_without_permission_cannot_manage_sales(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->get(route('sales.index'))->assertForbidden();
        $this->actingAs($user)->get(route('sales.pos'))->assertForbidden();
        $this->actingAs($user)->post(route('sales.store'), [])->assertForbidden();
    }

    public function test_company_settings_can_be_updated_by_authorized_user(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)
            ->get(route('settings.company.edit'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Settings/Company'));

        $this->actingAs($admin)
            ->put(route('settings.company.update'), [
                'company_name' => 'Llantas del Sur',
                'nit' => '123456789',
                'address' => 'Av. Principal 123',
                'phone' => '77712345',
                'qr_reference' => 'QR-TIENDA',
                'receipt_footer' => 'Gracias por su compra',
                'interest_rate' => '3.50',
                'credit_frequency' => 'monthly',
            ])->assertRedirect();

        $this->assertDatabaseHas('company_settings', [
            'company_name' => 'Llantas del Sur',
            'nit' => '123456789',
            'qr_reference' => 'QR-TIENDA',
            'interest_rate' => 3.5,
            'credit_frequency' => 'monthly',
        ]);

        $this->actingAs(User::factory()->create())
            ->get(route('settings.company.edit'))
            ->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function payload(Warehouse $warehouse, Product $product, array $overrides = []): array
    {
        return array_merge([
            'warehouse_id' => $warehouse->id,
            'sale_date' => '2026-12-02',
            'discount' => '0',
            'amount_tendered' => '200.00',
            'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 2]],
            'payments' => [['method' => 'cash', 'amount' => '200.00']],
        ], $overrides);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
