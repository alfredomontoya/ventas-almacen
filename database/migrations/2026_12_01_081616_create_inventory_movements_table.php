<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inventory_movements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained();
            $table->foreignId('warehouse_id')->constrained();
            $table->foreignId('destination_warehouse_id')->nullable()->constrained('warehouses');
            $table->foreignId('user_id')->nullable()->constrained();
            $table->string('type', 30);
            $table->integer('quantity');
            $table->integer('balance_after');
            $table->decimal('unit_cost', 12, 2)->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('happened_at');
            $table->nullableMorphs('reference');
            $table->timestamps();
            $table->index(['product_id', 'warehouse_id', 'happened_at']);
            $table->unique(['reference_type', 'reference_id', 'product_id', 'warehouse_id', 'type'], 'inventory_movements_reference_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inventory_movements');
    }
};
