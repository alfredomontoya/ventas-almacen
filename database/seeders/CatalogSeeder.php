<?php

namespace Database\Seeders;

use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\ComboItem;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Service;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Models\VehicleType;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Inventory\Services\InventoryMovementService;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Database\Seeder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CatalogSeeder extends Seeder
{
    private const INITIAL_STOCK_NOTE = 'Carga inicial';

    /**
     * @var array<string, array{description: string, subcategories: array<string, string>}>
     */
    private const CATEGORIES = [
        'Llantas' => [
            'description' => 'Neumáticos para vehículos',
            'subcategories' => [
                'Automóviles' => 'Llantas para automóviles',
                'Camionetas' => 'Llantas para camionetas y SUV',
            ],
        ],
        'Aceites y lubricantes' => [
            'description' => 'Aceites de motor y grasas',
            'subcategories' => [
                'Aceites de motor' => 'Aceites minerales, semisintéticos y sintéticos',
            ],
        ],
        'Filtros' => [
            'description' => 'Filtros de motor y cabina',
            'subcategories' => [
                'Filtros de motor' => 'Filtros de aceite, aire y combustible',
            ],
        ],
        'Frenos' => [
            'description' => 'Componentes del sistema de frenos',
            'subcategories' => [
                'Pastillas y discos' => 'Pastillas, discos, zapatas y líquido de frenos',
            ],
        ],
        'Baterías' => [
            'description' => 'Baterías y cargadores',
            'subcategories' => [
                'Baterías 12V' => 'Baterías de 12 voltios para vehículos',
            ],
        ],
        'Suspensión y dirección' => [
            'description' => 'Amortiguadores y componentes de dirección',
            'subcategories' => [
                'Amortiguadores' => 'Amortiguadores y componentes de suspensión',
            ],
        ],
        'Accesorios' => [
            'description' => 'Accesorios y repuestos de ruedas',
            'subcategories' => [
                'Tapacubos y válvulas' => 'Tapacubos, tuercas y válvulas de llanta',
            ],
        ],
        'Iluminación' => [
            'description' => 'Lámparas y focos para vehículos',
            'subcategories' => [
                'Lámparas LED' => 'Lámparas y focos LED',
            ],
        ],
        'Limpieza y cuidado' => [
            'description' => 'Productos de limpieza y cuidado automotriz',
            'subcategories' => [
                'Cuidado exterior' => 'Limpieza, ceras y protección exterior',
            ],
        ],
        'Herramientas y equipos' => [
            'description' => 'Herramientas y equipos de taller',
            'subcategories' => [],
        ],
    ];

    /**
     * @var array<string, string>
     */
    private const BRANDS = [
        'Michelin' => 'Fabricante de llantas',
        'Firestone' => 'Fabricante de llantas',
        'Bridgestone' => 'Fabricante de llantas',
        'Mobil' => 'Lubricantes y grasas',
        'Shell' => 'Lubricantes y combustibles',
        'Castrol' => 'Lubricantes de motor',
        'Bosch' => 'Repuestos y componentes automotrices',
        'K&N' => 'Filtros de alto rendimiento',
        'Varta' => 'Baterías para vehículos',
        'Monroe' => 'Suspensión y amortiguadores',
        'Hella' => 'Iluminación automotriz',
        'Sonax' => 'Limpieza y cuidado automotriz',
        'Stanley' => 'Herramientas y equipos',
    ];

    /**
     * @var list<string>
     */
    private const VEHICLE_TYPES = ['Automóvil', 'Camioneta'];

    /**
     * Los primeros 3 códigos conservan los productos creados originalmente.
     *
     * Columnas: código, SKU, nombre, categoría, subcategoría, marca, compra, venta,
     * stock mínimo, stock inicial, medida, tipo de vehículo.
     *
     * @var list<array{0: string, 1: string, 2: string, 3: string, 4: ?string, 5: ?string, 6: int, 7: int, 8: int, 9: int, 10: ?string, 11: ?string}>
     */
    private const PRODUCTS = [
        ['PRD-0001', 'SKU-0001', 'Llanta 205/55 R16', 'Llantas', 'Automóviles', 'Michelin', 480, 720, 4, 8, '205/55 R16', 'Automóvil'],
        ['PRD-0002', 'SKU-0002', 'Llanta 195/65 R15', 'Llantas', 'Automóviles', 'Michelin', 420, 630, 4, 8, '195/65 R15', 'Automóvil'],
        ['PRD-0003', 'SKU-0003', 'Llanta 225/45 R17', 'Llantas', 'Automóviles', 'Michelin', 560, 840, 4, 8, '225/45 R17', 'Automóvil'],
        ['PRD-0004', 'SKU-0004', 'Llanta 175/70 R13', 'Llantas', 'Automóviles', 'Firestone', 380, 570, 4, 8, '175/70 R13', 'Automóvil'],
        ['PRD-0005', 'SKU-0005', 'Llanta 265/70 R16', 'Llantas', 'Camionetas', 'Bridgestone', 780, 1170, 3, 6, '265/70 R16', 'Camioneta'],

        ['PRD-0006', 'SKU-0006', 'Aceite 20W-50 mineral 1 L', 'Aceites y lubricantes', 'Aceites de motor', 'Mobil', 35, 55, 6, 24, null, null],
        ['PRD-0007', 'SKU-0007', 'Aceite 10W-30 semisintético 1 L', 'Aceites y lubricantes', 'Aceites de motor', 'Shell', 55, 85, 6, 24, null, null],
        ['PRD-0008', 'SKU-0008', 'Aceite 5W-30 sintético 1 L', 'Aceites y lubricantes', 'Aceites de motor', 'Castrol', 80, 120, 6, 18, null, null],
        ['PRD-0009', 'SKU-0009', 'Aceite 15W-40 diésel 1 L', 'Aceites y lubricantes', 'Aceites de motor', 'Shell', 50, 78, 6, 24, null, null],
        ['PRD-0010', 'SKU-0010', 'Grasa multipropósito 1 kg', 'Aceites y lubricantes', 'Aceites de motor', 'Mobil', 30, 48, 4, 12, null, null],

        ['PRD-0011', 'SKU-0011', 'Filtro de aceite', 'Filtros', 'Filtros de motor', 'Bosch', 25, 42, 6, 20, null, null],
        ['PRD-0012', 'SKU-0012', 'Filtro de aire', 'Filtros', 'Filtros de motor', 'Bosch', 30, 50, 6, 20, null, null],
        ['PRD-0013', 'SKU-0013', 'Filtro de combustible', 'Filtros', 'Filtros de motor', 'Bosch', 28, 46, 4, 16, null, null],
        ['PRD-0014', 'SKU-0014', 'Filtro de cabina', 'Filtros', 'Filtros de motor', 'Bosch', 35, 58, 4, 16, null, null],
        ['PRD-0015', 'SKU-0015', 'Filtro de aire deportivo', 'Filtros', 'Filtros de motor', 'K&N', 120, 190, 2, 6, null, null],

        ['PRD-0016', 'SKU-0016', 'Pastillas de freno delanteras', 'Frenos', 'Pastillas y discos', 'Bosch', 90, 145, 4, 12, null, null],
        ['PRD-0017', 'SKU-0017', 'Pastillas de freno traseras', 'Frenos', 'Pastillas y discos', 'Bosch', 80, 130, 4, 12, null, null],
        ['PRD-0018', 'SKU-0018', 'Disco de freno ventilado', 'Frenos', 'Pastillas y discos', 'Bosch', 180, 280, 2, 8, null, null],
        ['PRD-0019', 'SKU-0019', 'Líquido de frenos DOT 4 1 L', 'Frenos', 'Pastillas y discos', 'Bosch', 25, 40, 6, 18, null, null],
        ['PRD-0020', 'SKU-0020', 'Zapatas de freno', 'Frenos', 'Pastillas y discos', 'Bosch', 70, 115, 3, 10, null, null],

        ['PRD-0021', 'SKU-0021', 'Batería 12V 45 Ah', 'Baterías', 'Baterías 12V', 'Varta', 380, 560, 2, 6, null, null],
        ['PRD-0022', 'SKU-0022', 'Batería 12V 60 Ah', 'Baterías', 'Baterías 12V', 'Varta', 480, 700, 2, 6, null, null],
        ['PRD-0023', 'SKU-0023', 'Batería 12V 75 Ah', 'Baterías', 'Baterías 12V', 'Varta', 620, 890, 2, 4, null, null],
        ['PRD-0024', 'SKU-0024', 'Batería 12V 100 Ah', 'Baterías', 'Baterías 12V', 'Varta', 850, 1200, 1, 4, null, null],
        ['PRD-0025', 'SKU-0025', 'Cargador de batería 12V', 'Baterías', 'Baterías 12V', 'Stanley', 150, 230, 2, 5, null, null],

        ['PRD-0026', 'SKU-0026', 'Amortiguador delantero', 'Suspensión y dirección', 'Amortiguadores', 'Monroe', 220, 340, 2, 8, null, null],
        ['PRD-0027', 'SKU-0027', 'Amortiguador trasero', 'Suspensión y dirección', 'Amortiguadores', 'Monroe', 190, 290, 2, 8, null, null],
        ['PRD-0028', 'SKU-0028', 'Rótula de suspensión', 'Suspensión y dirección', 'Amortiguadores', 'Bosch', 65, 105, 4, 12, null, null],
        ['PRD-0029', 'SKU-0029', 'Terminal de dirección', 'Suspensión y dirección', 'Amortiguadores', 'Bosch', 55, 90, 4, 12, null, null],
        ['PRD-0030', 'SKU-0030', 'Buje de barra estabilizadora', 'Suspensión y dirección', 'Amortiguadores', null, 25, 45, 5, 15, null, null],

        ['PRD-0031', 'SKU-0031', 'Tapacubos 14"', 'Accesorios', 'Tapacubos y válvulas', null, 45, 75, 4, 10, null, null],
        ['PRD-0032', 'SKU-0032', 'Tapacubos 15"', 'Accesorios', 'Tapacubos y válvulas', null, 50, 85, 4, 10, null, null],
        ['PRD-0033', 'SKU-0033', 'Tuercas de rueda (set 4)', 'Accesorios', 'Tapacubos y válvulas', null, 25, 42, 6, 20, null, null],
        ['PRD-0034', 'SKU-0034', 'Válvulas de llanta (set 4)', 'Accesorios', 'Tapacubos y válvulas', null, 15, 28, 10, 30, null, null],
        ['PRD-0035', 'SKU-0035', 'Cubierta de llanta de repuesto', 'Accesorios', 'Tapacubos y válvulas', null, 60, 95, 3, 8, null, null],

        ['PRD-0036', 'SKU-0036', 'Lámpara H4 LED', 'Iluminación', 'Lámparas LED', 'Hella', 60, 95, 4, 12, null, null],
        ['PRD-0037', 'SKU-0037', 'Lámpara H7 LED', 'Iluminación', 'Lámparas LED', 'Hella', 65, 100, 4, 12, null, null],
        ['PRD-0038', 'SKU-0038', 'Lámpara H11 LED', 'Iluminación', 'Lámparas LED', 'Hella', 70, 110, 4, 10, null, null],
        ['PRD-0039', 'SKU-0039', 'Foco auxiliar LED 4"', 'Iluminación', 'Lámparas LED', 'Hella', 120, 180, 2, 6, null, null],
        ['PRD-0040', 'SKU-0040', 'Tira LED para interior', 'Iluminación', 'Lámparas LED', null, 25, 40, 5, 15, null, null],

        ['PRD-0041', 'SKU-0041', 'Limpiador de llantas 500 ml', 'Limpieza y cuidado', 'Cuidado exterior', 'Sonax', 25, 42, 6, 18, null, null],
        ['PRD-0042', 'SKU-0042', 'Shampoo para autos 1 L', 'Limpieza y cuidado', 'Cuidado exterior', 'Sonax', 30, 50, 6, 18, null, null],
        ['PRD-0043', 'SKU-0043', 'Silicona para tablero', 'Limpieza y cuidado', 'Cuidado exterior', 'Sonax', 20, 35, 6, 20, null, null],
        ['PRD-0044', 'SKU-0044', 'Cera líquida 500 ml', 'Limpieza y cuidado', 'Cuidado exterior', 'Sonax', 35, 55, 4, 12, null, null],
        ['PRD-0045', 'SKU-0045', 'Paño de microfibra', 'Limpieza y cuidado', 'Cuidado exterior', null, 10, 18, 10, 30, null, null],

        ['PRD-0046', 'SKU-0046', 'Gato hidráulico 2T', 'Herramientas y equipos', null, 'Stanley', 220, 330, 2, 4, null, null],
        ['PRD-0047', 'SKU-0047', 'Llave de cruz', 'Herramientas y equipos', null, 'Stanley', 35, 58, 3, 10, null, null],
        ['PRD-0048', 'SKU-0048', 'Manómetro digital', 'Herramientas y equipos', null, 'Stanley', 45, 72, 4, 12, null, null],
        ['PRD-0049', 'SKU-0049', 'Kit de reparación de pinchazos', 'Herramientas y equipos', null, null, 30, 50, 5, 15, null, null],
        ['PRD-0050', 'SKU-0050', 'Compresor portátil 12V', 'Herramientas y equipos', null, 'Stanley', 180, 270, 2, 5, null, null],
    ];

    public function __construct(private readonly InventoryMovementService $movements) {}

    public function run(): void
    {
        [$categories, $subcategories] = $this->seedCategories();
        $brands = $this->seedBrands();
        $vehicleTypes = $this->seedVehicleTypes();
        $warehouse = Warehouse::query()->where('is_default', true)->firstOrFail();

        $pendingStock = [];

        foreach (self::PRODUCTS as [$code, $sku, $name, $categoryName, $subcategoryName, $brandName, $purchase, $sale, $minimum, $stock, $measure, $vehicleTypeName]) {
            $technical = $this->tireTechnicalData($measure);

            $product = Product::query()->updateOrCreate(
                ['code' => $code],
                [
                    'sku' => $sku,
                    'name' => $name,
                    'category_id' => $categories[$categoryName]->id,
                    'subcategory_id' => $subcategoryName === null ? null : $subcategories[$categoryName][$subcategoryName]->id,
                    'brand_id' => $brandName === null ? null : $brands[$brandName]->id,
                    'measure' => $measure,
                    'width' => $technical['width'],
                    'profile' => $technical['profile'],
                    'rim_diameter' => $technical['rim'],
                    'unit' => 'unidad',
                    'purchase_price' => $purchase,
                    'sale_price' => $sale,
                    'minimum_stock' => $minimum,
                    'active' => true,
                ]
            );

            $product->vehicleTypes()->sync(
                $vehicleTypeName === null ? [] : [$vehicleTypes[$vehicleTypeName]->id]
            );

            if (! $this->hasInitialStock($product, $warehouse)) {
                $pendingStock[] = [$product, $stock];
            }
        }

        $this->seedStock($pendingStock, $warehouse);
        $this->seedCombo();
        $this->seedServices();
    }

    /**
     * @return array{0: array<string, Category>, 1: array<string, array<string, Subcategory>>}
     */
    private function seedCategories(): array
    {
        $categories = [];
        $subcategories = [];

        foreach (self::CATEGORIES as $categoryName => $definition) {
            $category = Category::query()->updateOrCreate(
                ['name' => $categoryName],
                ['description' => $definition['description'], 'active' => true]
            );
            $categories[$categoryName] = $category;

            foreach ($definition['subcategories'] as $subcategoryName => $description) {
                $subcategories[$categoryName][$subcategoryName] = Subcategory::query()->updateOrCreate(
                    ['category_id' => $category->id, 'name' => $subcategoryName],
                    ['description' => $description, 'active' => true]
                );
            }
        }

        return [$categories, $subcategories];
    }

    /**
     * @return array<string, Brand>
     */
    private function seedBrands(): array
    {
        $brands = [];

        foreach (self::BRANDS as $name => $description) {
            $brands[$name] = Brand::query()->updateOrCreate(
                ['name' => $name],
                ['description' => $description, 'active' => true]
            );
        }

        return $brands;
    }

    /**
     * @return array<string, VehicleType>
     */
    private function seedVehicleTypes(): array
    {
        $vehicleTypes = [];

        foreach (self::VEHICLE_TYPES as $name) {
            $vehicleTypes[$name] = VehicleType::query()->updateOrCreate(
                ['name' => $name],
                ['active' => true]
            );
        }

        return $vehicleTypes;
    }

    /**
     * @param  list<array{0: Product, 1: int}>  $pendingStock
     */
    private function seedStock(array $pendingStock, Warehouse $warehouse): void
    {
        if ($pendingStock === []) {
            return;
        }

        $request = Request::create('/');

        DB::transaction(function () use ($pendingStock, $request, $warehouse): void {
            foreach ($pendingStock as [$product, $quantity]) {
                $this->movements->adjust($product, $warehouse, $quantity, self::INITIAL_STOCK_NOTE, $request);
            }
        });
    }

    private function hasInitialStock(Product $product, Warehouse $warehouse): bool
    {
        $quantity = Inventory::query()
            ->where('product_id', $product->id)
            ->where('warehouse_id', $warehouse->id)
            ->value('quantity');

        if ($quantity !== null && (int) $quantity > 0) {
            return true;
        }

        return InventoryMovement::query()
            ->where('product_id', $product->id)
            ->where('warehouse_id', $warehouse->id)
            ->exists();
    }

    /**
     * @return array{width: ?int, profile: ?int, rim: ?int}
     */
    private function tireTechnicalData(?string $measure): array
    {
        if ($measure === null || preg_match('/(\d+)\/(\d+)\s*R(\d+)/i', $measure, $matches) !== 1) {
            return ['width' => null, 'profile' => null, 'rim' => null];
        }

        return [
            'width' => (int) $matches[1],
            'profile' => (int) $matches[2],
            'rim' => (int) $matches[3],
        ];
    }

    private function seedCombo(): void
    {
        $combo = Combo::query()->updateOrCreate(
            ['name' => 'Set de llantas delanteras'],
            ['description' => 'Dos llantas con precio especial', 'price' => 1350, 'active' => true]
        );

        $products = Product::query()->whereIn('code', ['PRD-0001', 'PRD-0002'])->get();

        foreach ($products as $product) {
            ComboItem::query()->firstOrCreate(
                ['combo_id' => $combo->id, 'product_id' => $product->id],
                ['quantity' => 1]
            );
        }
    }

    private function seedServices(): void
    {
        foreach (['Cambio de llantas', 'Alineación', 'Balanceo', 'Montaje', 'Reparación de llantas'] as $name) {
            Service::query()->firstOrCreate(
                ['name' => $name],
                ['price' => 80, 'duration_minutes' => 45, 'active' => true]
            );
        }
    }
}
