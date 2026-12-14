<?php

namespace Database\Seeders;

use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Illuminate\Database\Seeder;

class OrganizationSeeder extends Seeder
{
    public function run(): void
    {
        $areas = [
            [
                'name' => 'Gerencia General',
                'description' => 'Dirección estratégica y administración general de la empresa.',
            ],
            [
                'name' => 'Administración',
                'description' => 'Gestión administrativa y documental de la empresa.',
            ],
            [
                'name' => 'Recursos Humanos',
                'description' => 'Gestión del personal, contratación y desarrollo organizacional.',
            ],
            [
                'name' => 'Contabilidad y Finanzas',
                'description' => 'Control contable, financiero y tributario.',
            ],
            [
                'name' => 'Ventas',
                'description' => 'Comercialización de productos y atención a clientes.',
            ],
            [
                'name' => 'Almacén e Inventarios',
                'description' => 'Control de existencias, recepción y despacho de productos.',
            ],
            [
                'name' => 'Compras y Proveedores',
                'description' => 'Adquisición de productos y gestión de proveedores.',
            ],
            [
                'name' => 'Servicios Técnicos',
                'description' => 'Prestación de servicios de instalación, alineación y mantenimiento.',
            ],
            [
                'name' => 'Tecnología y Sistemas',
                'description' => 'Administración de sistemas informáticos e infraestructura tecnológica.',
            ],
            [
                'name' => 'Logística y Distribución',
                'description' => 'Coordinación de transporte, entregas y distribución de productos.',
            ],
        ];

        $positions = [
            [
                'name' => 'Jefe',
                'description' => 'Responsable de dirigir y supervisar las actividades del área.',
            ],
            [
                'name' => 'Secretaria',
                'description' => 'Responsable del apoyo administrativo y documental del área.',
            ],
            [
                'name' => 'Profesional',
                'description' => 'Responsable de ejecutar actividades profesionales especializadas.',
            ],
            [
                'name' => 'Asistente',
                'description' => 'Responsable de brindar apoyo operativo y administrativo.',
            ],
            [
                'name' => 'Técnico',
                'description' => 'Responsable de ejecutar actividades técnicas del área.',
            ],
        ];

        foreach ($areas as $areaData) {
            $area = Area::factory()->create($areaData);

            foreach ($positions as $positionData) {
                Position::factory()
                    ->for($area)
                    ->create($positionData);
            }
        }

        $this->command->info('Se generaron 10 áreas y 50 puestos.');
    }
}
