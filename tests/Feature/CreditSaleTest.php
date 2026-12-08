<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Product;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Customers\Models\Customer;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Sales\Models\Sale;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CreditSaleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_credit_sale_creates_schedule_down_payment_and_decrements_stock(): void
    {
        [$warehouse, $product, $customer] = $this->fixtures();

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer))
            ->assertRedirect();

        $sale = Sale::query()->firstOrFail();
        $credit = Credit::query()->where('sale_id', $sale->id)->firstOrFail();

        $this->assertSame('credit', $sale->payment_type);
        $this->assertSame('1000.00', (string) $sale->total);
        $this->assertSame('200.00', (string) $credit->down_payment);
        $this->assertSame('800.00', (string) $credit->principal_amount);
        $this->assertSame('3.00', (string) $credit->interest_rate);
        $this->assertSame('pending', $credit->status);
        $this->assertSame('0.00', (string) $credit->paid_amount);
        $this->assertSame((string) $credit->total_amount, (string) $credit->balance);
        $this->assertSame(6, CreditInstallment::query()->where('credit_id', $credit->id)->count());
        $this->assertDatabaseHas('payments', ['sale_id' => $sale->id, 'method' => 'cash', 'amount' => 200]);
        $this->assertDatabaseHas('inventory', ['product_id' => $product->id, 'warehouse_id' => $warehouse->id, 'quantity' => 9]);
    }

    public function test_credit_sale_allows_zero_down_payment_without_sale_payments(): void
    {
        [$warehouse, $product, $customer] = $this->fixtures();

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'amount_tendered' => '0.00',
                'payments' => [],
                'credit' => [
                    'down_payment' => '0.00',
                    'installments_count' => 12,
                    'first_due_date' => '2027-01-02',
                    'frequency' => 'monthly',
                    'interest_rate' => '2.50',
                ],
            ]))
            ->assertRedirect();

        $sale = Sale::query()->firstOrFail();
        $credit = Credit::query()->where('sale_id', $sale->id)->firstOrFail();

        $this->assertSame('1000.00', (string) $credit->principal_amount);
        $this->assertSame('2.50', (string) $credit->interest_rate);
        $this->assertSame(0, $sale->payments()->count());
        $this->assertSame(12, CreditInstallment::query()->where('credit_id', $credit->id)->count());
    }

    public function test_credit_sale_validation_rejects_missing_customer_and_invalid_terms(): void
    {
        [$warehouse, $product, $customer] = $this->fixtures();

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'customer_id' => null,
            ]))
            ->assertSessionHasErrors('customer_id');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'credit' => $this->creditTerms(['down_payment' => '1000.00']),
            ]))
            ->assertSessionHasErrors('credit.down_payment');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'payments' => [['method' => 'cash', 'amount' => '100.00']],
            ]))
            ->assertSessionHasErrors('payments');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'credit' => $this->creditTerms(['first_due_date' => '2026-12-01']),
            ]))
            ->assertSessionHasErrors('credit.first_due_date');

        $this->actingAs($this->admin())
            ->post(route('sales.store'), $this->payload($warehouse, $product, $customer, [
                'credit' => $this->creditTerms(['installments_count' => 0]),
            ]))
            ->assertSessionHasErrors('credit.installments_count');

        $this->assertSame(0, Sale::query()->count());
        $this->assertSame(0, Credit::query()->count());
    }

    public function test_credit_is_exposed_in_sales_and_credit_pages(): void
    {
        [$warehouse, $product, $customer] = $this->fixtures();
        $admin = $this->admin();

        $this->actingAs($admin)->post(route('sales.store'), $this->payload($warehouse, $product, $customer))->assertRedirect();
        $sale = Sale::query()->firstOrFail();
        $credit = Credit::query()->firstOrFail();

        $this->actingAs($admin)
            ->get(route('sales.show', $sale))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sales/Show')
                ->where('sale.credit.number', $credit->number)
                ->where('sale.payment_type', 'credit')
                ->where('sale.payment_status', 'financed'));

        $this->actingAs($admin)
            ->get(route('sales.receipt', $sale))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('sale.credit.number', $credit->number));

        $this->actingAs($admin)
            ->get(route('credits.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Index')
                ->where('credits.data.0.id', $credit->id)
                ->where('credits.data.0.customer_name', $customer->name));

        $this->actingAs($admin)
            ->get(route('credits.show', $credit))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Show')
                ->where('credit.number', $credit->number)
                ->has('credit.installments', 6));

        $this->actingAs($admin)
            ->get(route('sales.pos'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sales/Pos')
                ->where('creditDefaults.interest_rate', '3.00')
                ->where('creditDefaults.frequency', 'monthly'));
    }

    public function test_credit_pages_require_view_permission(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('credits.index'))
            ->assertForbidden();
    }

    public function test_credit_can_be_filtered_by_overdue_status_and_printed(): void
    {
        [$warehouse, $product, $customer] = $this->fixtures();
        $admin = $this->admin();

        $this->actingAs($admin)->post(route('sales.store'), $this->payload($warehouse, $product, $customer))->assertRedirect();
        $credit = Credit::query()->firstOrFail();
        $credit->installments()->where('number', 1)->update(['due_date' => '2026-01-01']);

        $this->actingAs($admin)
            ->get(route('credits.index', ['status' => 'overdue']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Index')
                ->where('credits.data.0.id', $credit->id)
                ->where('credits.data.0.overdue_count', 1));

        $this->actingAs($admin)
            ->get(route('credits.index', ['q' => $customer->name]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('credits.data.0.id', $credit->id));

        $this->actingAs($admin)
            ->get(route('credits.print', $credit))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Print')
                ->where('credit.number', $credit->number)
                ->has('credit.installments', 6));
    }

    /**
     * @return array{0:Warehouse,1:Product,2:Customer}
     */
    private function fixtures(): array
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '1000.00']);
        $customer = Customer::factory()->create();
        Inventory::factory()->create([
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'quantity' => 10,
        ]);

        return [$warehouse, $product, $customer];
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function payload(Warehouse $warehouse, Product $product, Customer $customer, array $overrides = []): array
    {
        return array_merge([
            'customer_id' => $customer->id,
            'warehouse_id' => $warehouse->id,
            'sale_date' => '2026-12-02',
            'payment_type' => 'credit',
            'discount' => '0',
            'amount_tendered' => '200.00',
            'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 1]],
            'payments' => [['method' => 'cash', 'amount' => '200.00']],
            'credit' => $this->creditTerms(),
        ], $overrides);
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function creditTerms(array $overrides = []): array
    {
        return array_merge([
            'down_payment' => '200.00',
            'installments_count' => 6,
            'first_due_date' => '2027-01-02',
            'frequency' => 'monthly',
            'interest_rate' => '3.00',
        ], $overrides);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
