import InventoryController from './InventoryController'
import InventoryMovementController from './InventoryMovementController'
import KardexController from './KardexController'
const Controllers = {
    InventoryController: Object.assign(InventoryController, InventoryController),
InventoryMovementController: Object.assign(InventoryMovementController, InventoryMovementController),
KardexController: Object.assign(KardexController, KardexController),
}

export default Controllers