<?php

namespace App\Providers;

use App\Modules\Auth\Models\Role;
use App\Modules\Auth\Models\User;
use App\Modules\Auth\Policies\RolePolicy;
use App\Modules\Auth\Policies\UserPolicy;
use App\Modules\Catalog\Models\Brand;
use App\Modules\Catalog\Models\Category;
use App\Modules\Catalog\Models\Combo;
use App\Modules\Catalog\Models\Product;
use App\Modules\Catalog\Models\Service;
use App\Modules\Catalog\Models\Subcategory;
use App\Modules\Catalog\Models\VehicleType;
use App\Modules\Catalog\Policies\BrandPolicy;
use App\Modules\Catalog\Policies\CategoryPolicy;
use App\Modules\Catalog\Policies\ComboPolicy;
use App\Modules\Catalog\Policies\ProductPolicy;
use App\Modules\Catalog\Policies\ServicePolicy;
use App\Modules\Catalog\Policies\SubcategoryPolicy;
use App\Modules\Catalog\Policies\VehicleTypePolicy;
use App\Modules\Credits\Models\Credit;
use App\Modules\Credits\Models\CreditPayment;
use App\Modules\Credits\Policies\CreditPaymentPolicy;
use App\Modules\Credits\Policies\CreditPolicy;
use App\Modules\Customers\Models\Customer;
use App\Modules\Customers\Policies\CustomerPolicy;
use App\Modules\Employees\Models\Employee;
use App\Modules\Employees\Policies\EmployeePolicy;
use App\Modules\Inventory\Models\Inventory;
use App\Modules\Inventory\Models\InventoryMovement;
use App\Modules\Inventory\Policies\InventoryPolicy;
use App\Modules\Inventory\Policies\KardexPolicy;
use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use App\Modules\Organization\Policies\AreaPolicy;
use App\Modules\Organization\Policies\PositionPolicy;
use App\Modules\Purchases\Models\Purchase;
use App\Modules\Purchases\Policies\PurchasePolicy;
use App\Modules\Sales\Models\Payment;
use App\Modules\Sales\Models\Sale;
use App\Modules\Sales\Policies\PaymentPolicy;
use App\Modules\Sales\Policies\SalePolicy;
use App\Modules\Settings\Models\CompanySettings;
use App\Modules\Settings\Policies\CompanySettingsPolicy;
use App\Modules\Suppliers\Models\Supplier;
use App\Modules\Suppliers\Policies\SupplierPolicy;
use App\Modules\Warehouses\Models\Warehouse;
use App\Modules\Warehouses\Policies\WarehousePolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * @var array<class-string, class-string>
     */
    protected $policies = [
        User::class => UserPolicy::class,
        Role::class => RolePolicy::class,
        Employee::class => EmployeePolicy::class,
        Area::class => AreaPolicy::class,
        Position::class => PositionPolicy::class,
        Category::class => CategoryPolicy::class,
        Subcategory::class => SubcategoryPolicy::class,
        Brand::class => BrandPolicy::class,
        VehicleType::class => VehicleTypePolicy::class,
        Product::class => ProductPolicy::class,
        Combo::class => ComboPolicy::class,
        Service::class => ServicePolicy::class,
        Customer::class => CustomerPolicy::class,
        Supplier::class => SupplierPolicy::class,
        Warehouse::class => WarehousePolicy::class,
        Purchase::class => PurchasePolicy::class,
        Inventory::class => InventoryPolicy::class,
        InventoryMovement::class => KardexPolicy::class,
        Sale::class => SalePolicy::class,
        Payment::class => PaymentPolicy::class,
        Credit::class => CreditPolicy::class,
        CreditPayment::class => CreditPaymentPolicy::class,
        CompanySettings::class => CompanySettingsPolicy::class,
    ];

    public function boot(): void
    {
        $this->registerPolicies();
    }
}
