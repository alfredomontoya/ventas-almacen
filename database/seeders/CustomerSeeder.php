<?php

namespace Database\Seeders;

use App\Modules\Customers\Models\Customer;
use Illuminate\Database\Seeder;

class CustomerSeeder extends Seeder
{
    public function run(): void
    {
        // 40 clientes particulares
        Customer::factory()
            ->individual()
            ->count(40)
            ->create();

        // 10 clientes empresariales
        Customer::factory()
            ->business()
            ->count(10)
            ->create();
    }
}
