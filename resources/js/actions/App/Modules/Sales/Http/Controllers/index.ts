import SaleController from './SaleController'
import PaymentController from './PaymentController'
const Controllers = {
    SaleController: Object.assign(SaleController, SaleController),
PaymentController: Object.assign(PaymentController, PaymentController),
}

export default Controllers