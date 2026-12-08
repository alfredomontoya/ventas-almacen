<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Customers\Models\Customer;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use App\Modules\Sales\Models\SaleDetail;
use App\Modules\Warehouses\Models\Warehouse;
use Carbon\CarbonImmutable;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        $this->travelTo(CarbonImmutable::parse('2026-12-07 10:00:00'));
    }

    public function test_dashboard_exposes_real_metrics_and_charts(): void
    {
        $customer = Customer::factory()->create();
        Customer::factory()->inactive()->create();
        $warehouse = Warehouse::factory()->create();

        $category = Category::factory()->create(['name' => 'Llantas']);
        $product = Product::factory()->create([
            'category_id' => $category->id,
            'name' => 'Llanta A',
            'minimum_stock' => 4,
        ]);
        Inventory::factory()->create(['product_id' => $product->id, 'quantity' => 2]);
        Product::factory()->create(['name' => 'Llanta B', 'minimum_stock' => 4]);

        $sale = Sale::factory()->confirmed()->create([
            'customer_id' => $customer->id,
            'warehouse_id' => $warehouse->id,
            'sale_date' => '2026-12-07',
            'subtotal' => '100.00',
            'total' => '100.00',
        ]);
        SaleDetail::create([
            'sale_id' => $sale->id,
            'product_id' => $product->id,
            'item_type' => 'product',
            'name' => 'Llanta A',
            'quantity' => 2,
            'unit_price' => '50.00',
            'discount' => '0.00',
            'subtotal' => '100.00',
        ]);
        Payment::factory()->create(['sale_id' => $sale->id, 'amount' => '50.00', 'status' => 'confirmed']);
        Payment::factory()->pending()->create(['sale_id' => $sale->id, 'amount' => '70.00']);

        $credit = Credit::factory()->active()->create([
            'sale_id' => $sale->id,
            'customer_id' => $customer->id,
            'balance' => '500.00',
            'total_amount' => '500.00',
            'paid_amount' => '50.00',
        ]);
        CreditPayment::factory()->create(['credit_id' => $credit->id, 'amount' => '30.00', 'status' => 'confirmed']);
        CreditInstallment::factory()->create([
            'credit_id' => $credit->id,
            'number' => 1,
            'due_date' => '2026-12-06',
            'total_amount' => '100.00',
            'paid_amount' => '0.00',
        ]);
        Credit::factory()->annulled()->create(['balance' => '900.00', 'total_amount' => '900.00']);

        Purchase::factory()->confirmed()->create(['purchase_date' => '2026-12-07', 'total' => '200.00']);
        Purchase::factory()->create(['purchase_date' => '2026-12-07', 'total' => '999.00']);

        $this->actingAs($this->admin())
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard/Index')
                ->where('cards.sales_today.count', 1)
                ->where('cards.sales_today.total', '100.00')
                ->where('cards.sales_month.total', '100.00')
                ->where('cards.income', '80.00')
                ->where('cards.expenses', '200.00')
                ->where('cards.products.total', 2)
                ->where('cards.products.low_stock', 1)
                ->where('cards.products.out_of_stock', 1)
                ->where('cards.customers', Customer::query()->where('active', true)->count())
                ->where('cards.credits.pending', 1)
                ->where('cards.credits.overdue', 1)
                ->where('cards.credits.receivable', '500.00')
                ->where('filters.from', '2026-11-08')
                ->where('filters.to', '2026-12-07')
                ->has('charts.daily', 30)
                ->has('charts.monthly', 12)
                ->where('charts.top_products.0.name', 'Llanta A')
                ->where('charts.top_products.0.quantity', 2)
                ->where('charts.top_products.0.total', '100.00')
                ->where('charts.categories.0.name', 'Llantas')
                ->where('charts.categories.0.total', '100.00'));
    }

    public function test_dashboard_requires_view_permission(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('dashboard'))
            ->assertForbidden();
    }

    public function test_dashboard_limits_the_date_range_to_the_configured_maximum(): void
    {
        $this->actingAs($this->admin())
            ->get(route('dashboard', ['from' => '2026-01-01', 'to' => '2026-12-07']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('filters.from', '2026-09-06')
                ->where('filters.to', '2026-12-07')
                ->has('charts.daily', 93));
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
