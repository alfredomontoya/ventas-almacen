<?php

namespace Database\Seeders;

use App\Modules\Settings\Models\CompanySettings;
use Illuminate\Database\Seeder;

class CompanySettingsSeeder extends Seeder
{
    public function run(): void
    {
        CompanySettings::query()->firstOrCreate([], CompanySettings::defaults());
    }
}
