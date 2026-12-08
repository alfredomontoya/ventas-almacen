import PublicSite from './PublicSite'
import Dashboard from './Dashboard'
import Auth from './Auth'
import Employees from './Employees'
import Organization from './Organization'
import Catalog from './Catalog'
import Customers from './Customers'
import Suppliers from './Suppliers'
import Warehouses from './Warehouses'
import Purchases from './Purchases'
import Inventory from './Inventory'
import Sales from './Sales'
import Credits from './Credits'
import Settings from './Settings'
const Modules = {
    PublicSite: Object.assign(PublicSite, PublicSite),
Dashboard: Object.assign(Dashboard, Dashboard),
Auth: Object.assign(Auth, Auth),
Employees: Object.assign(Employees, Employees),
Organization: Object.assign(Organization, Organization),
Catalog: Object.assign(Catalog, Catalog),
Customers: Object.assign(Customers, Customers),
Suppliers: Object.assign(Suppliers, Suppliers),
Warehouses: Object.assign(Warehouses, Warehouses),
Purchases: Object.assign(Purchases, Purchases),
Inventory: Object.assign(Inventory, Inventory),
Sales: Object.assign(Sales, Sales),
Credits: Object.assign(Credits, Credits),
Settings: Object.assign(Settings, Settings),
}

export default Modules