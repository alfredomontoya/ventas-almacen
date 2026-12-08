<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table): void {
            $table->boolean('featured')->default(false)->after('active');
            $table->index(['active', 'featured']);
        });

        Schema::table('services', function (Blueprint $table): void {
            $table->boolean('featured')->default(false)->after('active');
            $table->index(['active', 'featured']);
        });

        Schema::table('company_settings', function (Blueprint $table): void {
            $table->string('logo_path')->nullable()->after('phone');
            $table->string('hero_image_path')->nullable()->after('logo_path');
            $table->string('email', 120)->nullable()->after('hero_image_path');
            $table->string('website', 160)->nullable()->after('email');
            $table->text('mission')->nullable()->after('website');
            $table->text('vision')->nullable()->after('mission');
            $table->json('social_links')->nullable()->after('vision');
        });
    }

    public function down(): void
    {
        Schema::table('company_settings', function (Blueprint $table): void {
            $table->dropColumn(['logo_path', 'hero_image_path', 'email', 'website', 'mission', 'vision', 'social_links']);
        });

        Schema::table('services', function (Blueprint $table): void {
            $table->dropIndex(['active', 'featured']);
            $table->dropColumn('featured');
        });

        Schema::table('products', function (Blueprint $table): void {
            $table->dropIndex(['active', 'featured']);
            $table->dropColumn('featured');
        });
    }
};
