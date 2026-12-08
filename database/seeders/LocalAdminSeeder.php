<?php

namespace Database\Seeders;

use App\Modules\Auth\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class LocalAdminSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::query()->firstOrCreate(
            ['email' => 'admin@ventas.test'],
            [
                'name' => 'Administrador',
                'username' => 'admin',
                'password' => Hash::make('password'),
                'active' => true,
                'theme' => 'system',
            ],
        );

        $user->syncRoles(['Superadministrador']);
    }
}
