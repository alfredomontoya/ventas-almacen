<?php

namespace Tests\Feature;

use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Services\ComboPricingService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ComboPricingServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_calculates_reference_total_and_discount(): void
    {
        $combo = Combo::factory()->create(['price' => '250.00']);
        $first = Product::factory()->create(['sale_price' => '100.00']);
        $second = Product::factory()->create(['sale_price' => '200.00']);
        ComboItem::factory()->create(['combo_id' => $combo->id, 'product_id' => $first->id, 'quantity' => 1]);
        ComboItem::factory()->create(['combo_id' => $combo->id, 'product_id' => $second->id, 'quantity' => 1]);

        $result = (new ComboPricingService)->calculate(
            $combo->items()->with('product')->get(),
            (float) $combo->price
        );

        $this->assertSame('300.00', $result['reference_total']);
        $this->assertSame('50.00', $result['discount']);
    }
}
