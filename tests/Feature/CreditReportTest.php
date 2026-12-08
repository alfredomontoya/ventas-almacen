<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditInstallment;
use App\Modules\Credits\Models\CreditPayment;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CreditReportTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_credit_index_exposes_overdue_and_upcoming_alerts(): void
    {
        $credit = Credit::factory()->create();
        $overdue = CreditInstallment::factory()->create([
            'credit_id' => $credit->id,
            'number' => 1,
            'due_date' => now()->subDay()->toDateString(),
            'total_amount' => '100.00',
            'paid_amount' => '0.00',
        ]);
        $upcoming = CreditInstallment::factory()->create([
            'credit_id' => $credit->id,
            'number' => 2,
            'due_date' => now()->addDays(3)->toDateString(),
            'total_amount' => '100.00',
            'paid_amount' => '0.00',
        ]);

        $this->actingAs($this->admin())
            ->get(route('credits.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Index')
                ->where('alerts.overdue.0.id', $overdue->id)
                ->where('alerts.overdue.0.credit_number', $credit->number)
                ->where('alerts.upcoming.0.id', $upcoming->id)
                ->where('alerts.upcoming.0.credit_number', $credit->number));
    }

    public function test_credit_report_totals_include_portfolio_overdue_and_received(): void
    {
        $credit = Credit::factory()->create([
            'status' => 'active',
            'balance' => '500.00',
            'total_amount' => '500.00',
            'paid_amount' => '50.00',
        ]);
        CreditInstallment::factory()->create([
            'credit_id' => $credit->id,
            'number' => 1,
            'due_date' => now()->subDay()->toDateString(),
            'total_amount' => '100.00',
            'paid_amount' => '0.00',
        ]);
        CreditPayment::factory()->create([
            'credit_id' => $credit->id,
            'amount' => '50.00',
            'status' => 'confirmed',
            'paid_at' => '2026-12-02 10:00:00',
        ]);

        $this->actingAs($this->admin())
            ->get(route('credits.report', ['from' => '2026-12-01', 'to' => '2026-12-31']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Report')
                ->where('totals.credits_count', 1)
                ->where('totals.portfolio', '500.00')
                ->where('totals.overdue_count', 1)
                ->where('totals.overdue_amount', '100.00')
                ->where('totals.received', '50.00'));
    }

    public function test_credit_report_requires_report_permission(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('credits.report'))
            ->assertForbidden();
    }

    public function test_annulled_credits_are_excluded_from_report_totals(): void
    {
        Credit::factory()->annulled()->create([
            'balance' => '900.00',
            'total_amount' => '900.00',
        ]);

        $this->actingAs($this->admin())
            ->get(route('credits.report'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Credits/Report')
                ->where('totals.credits_count', 0)
                ->where('totals.portfolio', '0.00'));
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('Superadministrador');

        return $admin;
    }
}
