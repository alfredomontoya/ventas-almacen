<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('code', 40)->unique();
            $table->string('sku', 40)->unique();
            $table->string('barcode', 60)->nullable()->unique();
            $table->string('name', 180);
            $table->text('description')->nullable();
            $table->foreignId('category_id')->constrained();
            $table->foreignId('subcategory_id')->nullable()->constrained();
            $table->foreignId('brand_id')->nullable()->constrained();
            $table->string('model', 100)->nullable();
            $table->string('measure', 40)->nullable();
            $table->string('type', 60)->nullable();
            $table->string('unit', 20)->default('unidad');
            $table->decimal('purchase_price', 12, 2)->default(0);
            $table->decimal('sale_price', 12, 2)->default(0);
            $table->unsignedInteger('minimum_stock')->default(0);
            $table->decimal('width', 6, 2)->nullable();
            $table->decimal('profile', 6, 2)->nullable();
            $table->decimal('rim_diameter', 6, 2)->nullable();
            $table->string('load_index', 20)->nullable();
            $table->string('speed_index', 20)->nullable();
            $table->string('construction_type', 60)->nullable();
            $table->string('terrain_type', 60)->nullable();
            $table->string('dot_info', 100)->nullable();
            $table->boolean('active')->default(true);
            $table->timestamps();
            $table->index(['active', 'name']);
            $table->index('category_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
