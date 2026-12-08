<?php

namespace Tests\Feature;

use App\Modules\Auth\Models\User;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\ProductImage;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Models\VehicleType;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProductCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
    }

    public function test_superadmin_can_create_product_with_image_and_vehicle_type(): void
    {
        Storage::fake('public');
        $category = Category::factory()->create();
        $vehicleType = VehicleType::factory()->create();

        $this->actingAs($this->admin())
            ->post(route('products.store'), $this->payload($category, [
                'vehicle_types' => [$vehicleType->id],
                'images' => [UploadedFile::fake()->image('llanta.jpg')],
            ]))
            ->assertRedirect();

        $product = Product::query()->where('code', 'PRD-TEST-1')->firstOrFail();
        $this->assertDatabaseHas('product_vehicle_type', [
            'product_id' => $product->id,
            'vehicle_type_id' => $vehicleType->id,
        ]);

        $image = $product->images()->firstOrFail();
        $this->assertTrue($image->is_primary);
        Storage::disk('public')->assertExists($image->path);
    }

    public function test_product_requires_unique_codes_and_matching_subcategory(): void
    {
        $category = Category::factory()->create();
        $otherCategory = Category::factory()->create();
        $subcategory = Subcategory::factory()->create(['category_id' => $otherCategory->id]);
        Product::factory()->create(['code' => 'PRD-TEST-1']);

        $this->actingAs($this->admin())
            ->post(route('products.store'), $this->payload($category, [
                'code' => 'PRD-TEST-1',
                'subcategory_id' => $subcategory->id,
                'sku' => 'SKU-OTHER',
            ]))
            ->assertSessionHasErrors(['code', 'subcategory_id']);
    }

    public function test_superadmin_can_update_and_remove_product_images(): void
    {
        $product = Product::factory()->create();
        $first = ProductImage::factory()->create(['product_id' => $product->id, 'is_primary' => true]);
        $second = ProductImage::factory()->create(['product_id' => $product->id, 'sort_order' => 1]);

        $this->actingAs($this->admin())
            ->put(route('products.update', $product), $this->payload($product->category, [
                'code' => $product->code,
                'sku' => $product->sku,
                'image_entries' => [
                    ['id' => $first->id, 'is_primary' => false, 'sort_order' => 0, 'remove' => true],
                    ['id' => $second->id, 'is_primary' => true, 'sort_order' => 5, 'remove' => false],
                ],
            ]))
            ->assertRedirect();

        $this->assertDatabaseMissing('product_images', ['id' => $first->id]);
        $this->assertDatabaseHas('product_images', [
            'id' => $second->id,
            'is_primary' => true,
            'sort_order' => 5,
        ]);
    }

    public function test_user_without_permission_cannot_update_product(): void
    {
        $product = Product::factory()->create();

        $this->actingAs(User::factory()->create())
            ->put(route('products.update', $product), $this->payload($product->category, [
                'code' => $product->code,
                'sku' => $product->sku,
            ]))
            ->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function payload(Category $category, array $overrides = []): array
    {
        return array_merge([
            'code' => 'PRD-TEST-1',
            'sku' => 'SKU-TEST-1',
            'name' => 'Llanta de prueba',
            'category_id' => $category->id,
            'unit' => 'unidad',
            'purchase_price' => '100.00',
            'sale_price' => '150.00',
            'minimum_stock' => 2,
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
