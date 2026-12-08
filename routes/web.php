<?php

use App\Modules\Auth\Http\Controllers\ProfileController;
use App\Modules\Auth\Http\Controllers\RoleController;
use App\Modules\Auth\Http\Controllers\UserController;
use App\Modules\Catalog\Http\Controllers\BrandController;
use App\Modules\Catalog\Http\Controllers\CategoryController;
use App\Modules\Catalog\Http\Controllers\ComboController;
use App\Modules\Catalog\Http\Controllers\ProductController;
use App\Modules\Catalog\Http\Controllers\ServiceController;
use App\Modules\Catalog\Http\Controllers\SubcategoryController;
use App\Modules\Catalog\Http\Controllers\VehicleTypeController;
use App\Modules\Credits\Http\Controllers\CreditController;
use App\Modules\Credits\Http\Controllers\CreditPaymentController;
use App\Modules\Customers\Http\Controllers\CustomerController;
use App\Modules\Dashboard\Http\Controllers\DashboardController;
use App\Modules\Employees\Http\Controllers\EmployeeController;
use App\Modules\Inventory\Http\Controllers\InventoryController;
use App\Modules\Inventory\Http\Controllers\InventoryMovementController;
use App\Modules\Inventory\Http\Controllers\KardexController;
use App\Modules\Organization\Http\Controllers\AreaController;
use App\Modules\Organization\Http\Controllers\PositionController;
use App\Modules\PublicSite\Http\Controllers\HomeController;
use App\Modules\Purchases\Http\Controllers\PurchaseController;
use App\Modules\Sales\Http\Controllers\PaymentController;
use App\Modules\Sales\Http\Controllers\SaleController;
use App\Modules\Settings\Http\Controllers\CompanySettingsController;
use App\Modules\Settings\Http\Controllers\UserPreferencesController;
use App\Modules\Suppliers\Http\Controllers\SupplierController;
use App\Modules\Warehouses\Http\Controllers\WarehouseController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::middleware('auth')->group(function (): void {
    Route::get('/dashboard', DashboardController::class)->middleware('can:dashboard.view')->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::put('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::put('/profile/password', [ProfileController::class, 'password'])->name('profile.password');
    Route::put('/profile/theme', [ProfileController::class, 'theme'])->name('profile.theme');

    Route::resource('users', UserController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('users/{user}/toggle', [UserController::class, 'toggle'])->name('users.toggle');

    Route::resource('roles', RoleController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('employees', EmployeeController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('employees/{employee}/toggle', [EmployeeController::class, 'toggle'])->name('employees.toggle');

    Route::resource('areas', AreaController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('areas/{area}/toggle', [AreaController::class, 'toggle'])->name('areas.toggle');
    Route::resource('positions', PositionController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('positions/{position}/toggle', [PositionController::class, 'toggle'])->name('positions.toggle');

    Route::resource('categories', CategoryController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('categories/{category}/toggle', [CategoryController::class, 'toggle'])->name('categories.toggle');

    Route::resource('subcategories', SubcategoryController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('subcategories/{subcategory}/toggle', [SubcategoryController::class, 'toggle'])->name('subcategories.toggle');

    Route::resource('brands', BrandController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('brands/{brand}/toggle', [BrandController::class, 'toggle'])->name('brands.toggle');

    Route::resource('vehicle-types', VehicleTypeController::class)
        ->parameters(['vehicle-types' => 'vehicleType'])
        ->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('vehicle-types/{vehicleType}/toggle', [VehicleTypeController::class, 'toggle'])->name('vehicle-types.toggle');

    Route::resource('products', ProductController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('products/{product}/toggle', [ProductController::class, 'toggle'])->name('products.toggle');
    Route::delete('product-images/{productImage}', [ProductController::class, 'deleteImage'])->name('product-images.destroy');

    Route::resource('combos', ComboController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('combos/{combo}/toggle', [ComboController::class, 'toggle'])->name('combos.toggle');

    Route::resource('services', ServiceController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('services/{service}/toggle', [ServiceController::class, 'toggle'])->name('services.toggle');

    Route::resource('customers', CustomerController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('customers/{customer}/toggle', [CustomerController::class, 'toggle'])->name('customers.toggle');

    Route::resource('suppliers', SupplierController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('suppliers/{supplier}/toggle', [SupplierController::class, 'toggle'])->name('suppliers.toggle');

    Route::resource('warehouses', WarehouseController::class)->except(['create', 'edit', 'show', 'destroy']);
    Route::patch('warehouses/{warehouse}/toggle', [WarehouseController::class, 'toggle'])->name('warehouses.toggle');

    Route::resource('purchases', PurchaseController::class)->except(['create', 'edit', 'destroy']);
    Route::patch('purchases/{purchase}/confirm', [PurchaseController::class, 'confirm'])->name('purchases.confirm');

    Route::get('inventory', [InventoryController::class, 'index'])->name('inventory.index');
    Route::post('inventory/adjustments', [InventoryMovementController::class, 'adjust'])->name('inventory.adjustments.store');
    Route::post('inventory/transfers', [InventoryMovementController::class, 'transfer'])->name('inventory.transfers.store');
    Route::get('kardex', [KardexController::class, 'index'])->name('kardex.index');

    Route::get('sales/pos', [SaleController::class, 'pos'])->name('sales.pos');
    Route::get('sales/{sale}/receipt', [SaleController::class, 'receipt'])->name('sales.receipt');
    Route::patch('sales/{sale}/cancel', [SaleController::class, 'cancel'])->name('sales.cancel');
    Route::resource('sales', SaleController::class)->only(['index', 'store', 'show']);

    Route::patch('payments/{payment}/confirm', [PaymentController::class, 'confirm'])->name('payments.confirm');
    Route::patch('payments/{payment}/reverse', [PaymentController::class, 'reverse'])->name('payments.reverse');

    Route::get('credits', [CreditController::class, 'index'])->name('credits.index');
    Route::get('credits/report', [CreditController::class, 'report'])->name('credits.report');
    Route::get('credits/{credit}/print', [CreditController::class, 'print'])->name('credits.print');
    Route::get('credits/{credit}', [CreditController::class, 'show'])->name('credits.show');
    Route::post('credits/{credit}/payments', [CreditPaymentController::class, 'store'])->name('credits.payments.store');
    Route::patch('credit-payments/{payment}/confirm', [CreditPaymentController::class, 'confirm'])->name('credit-payments.confirm');
    Route::patch('credit-payments/{payment}/reverse', [CreditPaymentController::class, 'reverse'])->name('credit-payments.reverse');

    Route::get('settings/preferences', [UserPreferencesController::class, 'edit'])->name('settings.preferences.edit');
    Route::put('settings/preferences', [UserPreferencesController::class, 'update'])->name('settings.preferences.update');
    Route::delete('settings/preferences', [UserPreferencesController::class, 'reset'])->name('settings.preferences.reset');

    Route::get('settings/company', [CompanySettingsController::class, 'edit'])->name('settings.company.edit');
    Route::put('settings/company', [CompanySettingsController::class, 'update'])->name('settings.company.update');
});
