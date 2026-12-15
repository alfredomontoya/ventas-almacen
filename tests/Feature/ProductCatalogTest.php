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

    public function test_first_uploaded_image_is_primary_when_none_is_chosen(): void
    {
        Storage::fake('public');
        $category = Category::factory()->create();

        $this->actingAs($this->admin())
            ->post(route('products.store'), $this->payload($category, [
                'images' => [
                    UploadedFile::fake()->image('primera.jpg'),
                    UploadedFile::fake()->image('segunda.jpg'),
                    UploadedFile::fake()->image('tercera.jpg'),
                ],
            ]))
            ->assertRedirect();

        $product = Product::query()->where('code', 'PRD-TEST-1')->firstOrFail();
        $images = $product->images()->orderBy('sort_order')->get();

        $this->assertCount(3, $images);
        $this->assertTrue($images[0]->is_primary);
        $this->assertFalse($images[1]->is_primary);
        $this->assertFalse($images[2]->is_primary);
    }

    public function test_superadmin_can_choose_which_uploaded_image_is_primary(): void
    {
        Storage::fake('public');
        $category = Category::factory()->create();

        $response = $this->actingAs($this->admin())
            ->post(route('products.store', ['q' => 'llanta']), $this->payload($category, [
                'images' => [
                    UploadedFile::fake()->image('primera.jpg'),
                    UploadedFile::fake()->image('segunda.jpg'),
                ],
                'primary_image_index' => 1,
            ]));

        $product = Product::query()->where('code', 'PRD-TEST-1')->firstOrFail();
        $images = $product->images()->orderBy('sort_order')->get();

        $response->assertRedirect(route('products.show', ['product' => $product, 'q' => 'llanta']));
        $this->assertCount(2, $images);
        $this->assertFalse($images[0]->is_primary);
        $this->assertTrue($images[1]->is_primary);
    }

    public function test_uploaded_image_can_become_primary_on_update(): void
    {
        Storage::fake('public');
        $product = Product::factory()->create();
        $existing = ProductImage::factory()->create(['product_id' => $product->id, 'is_primary' => true]);

        $this->actingAs($this->admin())
            ->put(route('products.update', $product), $this->payload($product->category, [
                'code' => $product->code,
                'sku' => $product->sku,
                'image_entries' => [
                    ['id' => $existing->id, 'is_primary' => true, 'sort_order' => 0, 'remove' => false],
                ],
                'images' => [UploadedFile::fake()->image('nueva.jpg')],
                'primary_image_index' => 0,
            ]))
            ->assertRedirect();

        $newImage = $product->images()->where('id', '!=', $existing->id)->firstOrFail();

        $this->assertFalse((bool) $existing->fresh()->is_primary);
        $this->assertTrue((bool) $newImage->is_primary);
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

    public function test_superadmin_can_update_product_without_changing_name_when_removing_images(): void
    {
        Storage::fake('public');
        $product = Product::factory()->create(['name' => 'JUEGO DE LLAVES DE DATO']);
        $image = ProductImage::factory()->create(['product_id' => $product->id, 'is_primary' => true]);

        $this->actingAs($this->admin())
            ->post(route('products.update', $product), $this->payload($product->category, [
                'name' => $product->name,
                'code' => $product->code,
                'sku' => $product->sku,
                'image_entries' => [
                    ['id' => $image->id, 'is_primary' => true, 'sort_order' => 0, 'remove' => true],
                ],
            ]), ['X-HTTP-Method-Override' => 'PUT'])
            ->assertRedirect(route('products.show', $product))
            ->assertSessionHasNoErrors();

        $this->assertDatabaseMissing('product_images', ['id' => $image->id]);
        $this->assertSame('JUEGO DE LLAVES DE DATO', $product->fresh()->name);
    }

    public function test_product_validation_messages_are_in_spanish(): void
    {
        $category = Category::factory()->create();

        $this->actingAs($this->admin())
            ->post(route('products.store'), $this->payload($category, ['name' => '']))
            ->assertSessionHasErrors(['name' => 'El campo nombre es obligatorio.']);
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
