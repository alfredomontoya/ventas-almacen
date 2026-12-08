<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Customers\Models\Customer;
use App\Modules\Warehouses\Models\Warehouse;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TablePreferencesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_user_can_update_and_reset_table_preferences(): void
    {
        $user = $this->admin();
        $warehouse = Warehouse::factory()->create();

        $this->actingAs($user)
            ->put(route('settings.preferences.update'), [
                'per_page' => 25,
                'per_page_options' => [5, 10, 25, 50],
                'table_density' => 'compact',
                'default_warehouse_id' => $warehouse->id,
                'home_route' => 'sales.pos',
                'remember_filters' => true,
            ])
            ->assertRedirect();

        $user->refresh();
        $this->assertSame(25, $user->preferences['per_page']);
        $this->assertSame([5, 10, 25, 50], $user->preferences['per_page_options']);
        $this->assertSame('compact', $user->preferences['table_density']);
        $this->assertSame($warehouse->id, $user->preferences['default_warehouse_id']);
        $this->assertSame('sales.pos', $user->preferences['home_route']);
        $this->assertTrue($user->preferences['remember_filters']);

        $this->actingAs($user)
            ->delete(route('settings.preferences.reset'))
            ->assertRedirect();

        $this->assertNull($user->refresh()->preferences);
    }

    public function test_preferences_reject_default_outside_selected_options(): void
    {
        $this->actingAs($this->admin())
            ->put(route('settings.preferences.update'), [
                'per_page' => 100,
                'per_page_options' => [5, 10],
                'table_density' => 'comfortable',
                'default_warehouse_id' => null,
                'home_route' => 'dashboard',
                'remember_filters' => false,
            ])
            ->assertSessionHasErrors(['per_page']);
    }

    public function test_preferences_reject_a_home_route_without_permission(): void
    {
        $user = $this->userWithRole('Técnico');

        $this->actingAs($user)
            ->put(route('settings.preferences.update'), [
                'per_page' => 10,
                'per_page_options' => [5, 10],
                'table_density' => 'comfortable',
                'default_warehouse_id' => null,
                'home_route' => 'sales.pos',
                'remember_filters' => false,
            ])
            ->assertSessionHasErrors(['home_route']);
    }

    public function test_per_page_uses_the_user_preference_and_only_allowed_values(): void
    {
        $user = $this->admin();
        $user->forceFill(['preferences' => ['per_page' => 5, 'per_page_options' => [5, 10]]])->save();
        Customer::factory()->count(12)->create();

        $this->actingAs($user)
            ->get(route('customers.index', ['per_page' => 10]))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Customers/Index')
                ->where('customers.per_page', 10)
                ->has('customers.data', 10));

        $this->actingAs($user)
            ->get(route('customers.index', ['per_page' => 7]))
            ->assertInertia(fn (Assert $page) => $page
                ->where('customers.per_page', 5)
                ->has('customers.data', 5));
    }

    public function test_customers_can_be_sorted_from_the_query_string(): void
    {
        $user = $this->admin();
        Customer::factory()->create(['name' => 'Alfa']);
        Customer::factory()->create(['name' => 'Zulu']);

        $this->actingAs($user)
            ->get(route('customers.index', ['sort' => 'name', 'direction' => 'desc']))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Customers/Index')
                ->where('customers.data.0.name', 'Zulu'));
    }

    public function test_login_redirects_to_the_preferred_home_page(): void
    {
        $user = $this->loginUser('Superadministrador', ['home_route' => 'sales.pos']);

        $this->assertTrue(Hash::check('password', $user->password));

        $this->post(route('login.store'), [
            'username' => $user->username,
            'password' => 'password',
        ])->assertRedirect(route('sales.pos'));
    }

    public function test_login_falls_back_when_the_preferred_page_is_not_permitted(): void
    {
        $user = $this->loginUser('Técnico', ['home_route' => 'sales.pos']);

        $this->post(route('login.store'), [
            'username' => $user->username,
            'password' => 'password',
        ])->assertRedirect(route('dashboard'));
    }

    public function test_remembered_filters_are_applied_and_cleared(): void
    {
        $user = $this->admin();
        $user->forceFill([
            'preferences' => [
                'remember_filters' => true,
                'filters' => ['customers' => ['q' => 'Alfa', 'active' => null, 'category_id' => null]],
            ],
        ])->save();
        Customer::factory()->create(['name' => 'Alfa']);
        Customer::factory()->create(['name' => 'Zulu']);

        $this->actingAs($user)
            ->get(route('customers.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('filters.q', 'Alfa')
                ->has('customers.data', 1));

        $this->actingAs($user)
            ->get(route('customers.index', ['q' => '']))
            ->assertInertia(fn (Assert $page) => $page
                ->where('filters.q', '')
                ->has('customers.data', 2));

        $this->assertArrayNotHasKey('customers', $user->refresh()->preferences['filters']);
    }

    public function test_filters_are_remembered_from_the_query_string(): void
    {
        $user = $this->admin();
        $user->forceFill(['preferences' => ['remember_filters' => true]])->save();

        $this->actingAs($user)
            ->get(route('customers.index', ['q' => 'Zulu', 'active' => '0']))
            ->assertOk();

        $stored = $user->refresh()->preferences['filters']['customers'];

        $this->assertSame('Zulu', $stored['q']);
        $this->assertSame('0', $stored['active']);
    }

    public function test_preferences_page_only_lists_permitted_home_routes(): void
    {
        $user = $this->userWithRole('Técnico');
        $user->forceFill(['preferences' => ['per_page' => 10, 'per_page_options' => [5, 10]]])->save();

        $this->actingAs($user)
            ->get(route('settings.preferences.edit'))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Settings/Preferences')
                ->where('preferences.table_density', 'comfortable')
                ->where('homeOptions', fn ($options) => collect($options)->pluck('value')->all() === [
                    'dashboard',
                    'sales.index',
                    'purchases.index',
                    'inventory.index',
                    'products.index',
                    'credits.index',
                ]));
    }

    private function admin(): User
    {
        return $this->userWithRole('Superadministrador');
    }

    private function userWithRole(string $role): User
    {
        $user = User::factory()->create();
        $user->assignRole($role);

        return $user;
    }

    /**
     * @param  array<string, mixed>  $preferences
     */
    private function loginUser(string $role, array $preferences = []): User
    {
        $user = User::query()->create([
            'name' => 'Usuario de prueba',
            'username' => 'login-'.Str::lower(Str::random(8)),
            'email' => Str::lower(Str::random(8)).'@example.test',
            'password' => 'password',
            'active' => true,
            'theme' => 'system',
            'preferences' => $preferences,
        ]);
        $user->assignRole($role);

        return $user;
    }
}
