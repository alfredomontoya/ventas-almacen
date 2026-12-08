<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->foreignId('employee_id')->nullable()->unique()->after('email')->constrained()->restrictOnDelete();
            $table->string('username', 100)->unique()->after('email');
            $table->boolean('active')->default(true)->after('username');
            $table->string('theme', 10)->default('system')->after('active');
            $table->string('photo_path')->nullable()->after('theme');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropForeign(['employee_id']);
            $table->dropColumn(['employee_id', 'username', 'active', 'theme', 'photo_path']);
        });
    }
};
