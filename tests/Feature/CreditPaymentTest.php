<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Product;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Customers\Models\Customer;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Sales\Models\Sale;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CreditPaymentTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_cash_payment_allocates_interest_first_and_marks_installments(): void
    {
        $credit = $this->creditSale();

        $this->actingAs($this->admin())
            ->post(route('credits.payments.store', $credit), ['method' => 'cash', 'amount' => '200.00'])
            ->assertRedirect();

        $credit->refresh();
        $this->assertSame('200.00', (string) $credit->paid_amount);
        $this->assertSame('686.07', (string) $credit->balance);
        $this->assertSame('active', $credit->status);

        $first = CreditInstallment::query()->where('credit_id', $credit->id)->where('number', 1)->firstOrFail();
        $second = CreditInstallment::query()->where('credit_id', $credit->id)->where('number', 2)->firstOrFail();

        $this->assertSame('paid', $first->status);
        $this->assertSame('147.68', (string) $first->paid_amount);
        $this->assertSame('partial', $second->status);
        $this->assertSame('20.29', (string) $second->paid_interest);
        $this->assertSame('32.03', (string) $second->paid_principal);
        $this->assertSame('confirmed', CreditPayment::query()->firstOrFail()->status);

        $this->actingAs($this->admin())
            ->get(route('credits.show', $credit))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Show')
                ->where('credit.paid_amount', '200.00')
                ->where('credit.payments.0.amount', '200.00'));
    }

    public function test_qr_payment_stays_pending_until_confirmed_and_can_be_reversed(): void
    {
        $credit = $this->creditSale();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('credits.payments.store', $credit), [
                'method' => 'qr',
                'amount' => '50.00',
                'reference' => 'QR-123',
            ])->assertRedirect();

        $payment = CreditPayment::query()->firstOrFail();
        $this->assertSame('pending', $payment->status);
        $this->assertSame('0.00', (string) $credit->fresh()->paid_amount);

        $this->actingAs($admin)
            ->patch(route('credit-payments.confirm', $payment))
            ->assertRedirect();

        $this->assertSame('confirmed', $payment->fresh()->status);
        $this->assertSame('50.00', (string) $credit->fresh()->paid_amount);
        $this->assertSame('836.07', (string) $credit->fresh()->balance);

        $this->actingAs($admin)
            ->patch(route('credit-payments.reverse', $payment), ['reason' => 'Pago duplicado'])
            ->assertRedirect();

        $payment->refresh();
        $this->assertSame('reversed', $payment->status);
        $this->assertSame('Pago duplicado', $payment->reversal_reason);
        $this->assertSame('0.00', (string) $credit->fresh()->paid_amount);
        $this->assertSame('886.07', (string) $credit->fresh()->balance);
        $this->assertSame('pending', $credit->fresh()->status);
    }

    public function test_pending_payments_reserve_balance_and_overpayment_is_rejected(): void
    {
        $credit = $this->creditSale();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('credits.payments.store', $credit), ['method' => 'cash', 'amount' => '900.00'])
            ->assertStatus(422);

        $this->actingAs($admin)
            ->post(route('credits.payments.store', $credit), [
                'method' => 'qr',
                'amount' => '500.00',
                'reference' => 'QR-500',
            ])->assertRedirect();

        $this->actingAs($admin)
            ->post(route('credits.payments.store', $credit), ['method' => 'cash', 'amount' => '500.00'])
            ->assertStatus(422);

        $this->assertSame(1, CreditPayment::query()->count());
    }

    public function test_credit_payment_authorization_and_terminal_statuses(): void
    {
        $credit = $this->creditSale();
        $payment = CreditPayment::factory()->create([
            'credit_id' => $credit->id,
            'status' => 'confirmed',
            'amount' => '50.00',
            'paid_at' => now(),
        ]);

        $this->actingAs(User::factory()->create())
            ->post(route('credits.payments.store', $credit), ['method' => 'cash', 'amount' => '10.00'])
            ->assertForbidden();

        $this->actingAs(User::factory()->create())
            ->patch(route('credit-payments.confirm', $payment))
            ->assertForbidden();

        $this->actingAs($this->admin())
            ->patch(route('credit-payments.confirm', $payment))
            ->assertStatus(409);

        $this->actingAs($this->admin())
            ->patch(route('credit-payments.reverse', $payment))
            ->assertRedirect();

        $this->actingAs($this->admin())
            ->patch(route('credit-payments.reverse', $payment))
            ->assertStatus(409);
    }

    public function test_cancelling_a_credit_sale_annuls_credit_and_reverses_payments(): void
    {
        [$credit, $warehouse, $product] = $this->creditSaleWithFixtures();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post(route('credits.payments.store', $credit), ['method' => 'cash', 'amount' => '100.00'])
            ->assertRedirect();

        $sale = Sale::query()->firstOrFail();

        $this->actingAs($admin)
            ->patch(route('sales.cancel', $sale))
            ->assertRedirect();

        $credit->refresh();
        $this->assertSame('annulled', $credit->status);
        $this->assertNotNull($credit->annulled_at);
        $this->assertSame('0.00', (string) $credit->balance);
        $this->assertSame(
            0,
            CreditInstallment::query()->where('credit_id', $credit->id)->where('status', '!=', 'cancelled')->count()
        );
        $this->assertSame('reversed', CreditPayment::query()->firstOrFail()->status);
        $this->assertSame(0, $sale->payments()->where('status', 'confirmed')->count());
        $this->assertDatabaseHas('inventory', [
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'quantity' => 10,
        ]);
    }

    private function creditSale(): Credit
    {
        return $this->createCreditSale()[0];
    }

    /**
     * @return array{0:Credit,1:Warehouse,2:Product}
     */
    private function creditSaleWithFixtures(): array
    {
        return $this->createCreditSale();
    }

    /**
     * @return array{0:Credit,1:Warehouse,2:Product}
     */
    private function createCreditSale(): array
    {
        $warehouse = Warehouse::factory()->create();
        $product = Product::factory()->create(['sale_price' => '1000.00']);
        $customer = Customer::factory()->create();
        Inventory::factory()->create([
            'product_id' => $product->id,
            'warehouse_id' => $warehouse->id,
            'quantity' => 10,
        ]);

        $this->actingAs($this->admin())
            ->post(route('sales.store'), [
                'customer_id' => $customer->id,
                'warehouse_id' => $warehouse->id,
                'sale_date' => '2026-12-02',
                'payment_type' => 'credit',
                'discount' => '0',
                'amount_tendered' => '200.00',
                'items' => [['item_type' => 'product', 'item_id' => $product->id, 'quantity' => 1]],
                'payments' => [['method' => 'cash', 'amount' => '200.00']],
                'credit' => [
                    'down_payment' => '200.00',
                    'installments_count' => 6,
                    'first_due_date' => '2027-01-02',
                    'frequency' => 'monthly',
                    'interest_rate' => '3.00',
                ],
            ])->assertRedirect();

        return [Credit::query()->firstOrFail(), $warehouse, $product];
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
