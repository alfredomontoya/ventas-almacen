import CategoryController from './CategoryController'
import SubcategoryController from './SubcategoryController'
import BrandController from './BrandController'
import VehicleTypeController from './VehicleTypeController'
import ProductController from './ProductController'
import ComboController from './ComboController'
import ServiceController from './ServiceController'
const Controllers = {
    CategoryController: Object.assign(CategoryController, CategoryController),
SubcategoryController: Object.assign(SubcategoryController, SubcategoryController),
BrandController: Object.assign(BrandController, BrandController),
VehicleTypeController: Object.assign(VehicleTypeController, VehicleTypeController),
ProductController: Object.assign(ProductController, ProductController),
ComboController: Object.assign(ComboController, ComboController),
ServiceController: Object.assign(ServiceController, ServiceController),
}

export default Controllers