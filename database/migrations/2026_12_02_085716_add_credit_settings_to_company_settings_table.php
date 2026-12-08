<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('company_settings', function (Blueprint $table) {
            $table->decimal('interest_rate', 5, 2)->default(3)->after('receipt_footer');
            $table->string('credit_frequency', 20)->default('monthly')->after('interest_rate');
        });
    }

    public function down(): void
    {
        Schema::table('company_settings', function (Blueprint $table) {
            $table->dropColumn(['interest_rate', 'credit_frequency']);
        });
    }
};
