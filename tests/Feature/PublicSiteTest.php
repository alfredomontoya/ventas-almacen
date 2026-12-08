<?php

namespace Tests\Feature;

use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicSiteTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_visit_public_home(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('PublicSite/Home')
                ->where('company.name', 'Ventas Almacén')
                ->has('products')
                ->has('services'));
    }

    public function test_home_prioritizes_featured_products_and_hides_inactive_ones(): void
    {
        $category = Category::factory()->create();

        Product::factory()->featured()->create([
            'category_id' => $category->id,
            'name' => 'Llanta destacada',
            'sale_price' => '150.00',
        ]);
        Product::factory()->create([
            'category_id' => $category->id,
            'name' => 'Llanta normal',
        ]);
        Product::factory()->featured()->inactive()->create([
            'category_id' => $category->id,
            'name' => 'Llanta inactiva',
        ]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('products', 1)
                ->where('products.0.name', 'Llanta destacada')
                ->where('products.0.sale_price', '150.00'));
    }

    public function test_home_falls_back_to_latest_active_products_when_none_are_featured(): void
    {
        $category = Category::factory()->create();

        Product::factory()->create(['category_id' => $category->id, 'name' => 'Producto activo A']);
        Product::factory()->create(['category_id' => $category->id, 'name' => 'Producto activo B']);
        Product::factory()->inactive()->create(['category_id' => $category->id, 'name' => 'Producto inactivo']);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('products', 2)
                ->where('products.0.name', 'Producto activo B')
                ->where('products.1.name', 'Producto activo A'));
    }

    public function test_home_lists_active_services_with_featured_first(): void
    {
        Service::factory()->create(['name' => 'Alineación', 'price' => '80.00']);
        Service::factory()->featured()->create(['name' => 'Balanceo', 'price' => '60.00']);
        Service::factory()->inactive()->create(['name' => 'Servicio inactivo']);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('services', 2)
                ->where('services.0.name', 'Balanceo')
                ->where('services.0.price', '60.00')
                ->where('services.1.name', 'Alineación'));
    }

    public function test_login_page_is_still_available(): void
    {
        $this->get('/login')->assertOk();
    }
}
