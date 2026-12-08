import CreditController from './CreditController'
import CreditPaymentController from './CreditPaymentController'
const Controllers = {
    CreditController: Object.assign(CreditController, CreditController),
CreditPaymentController: Object.assign(CreditPaymentController, CreditPaymentController),
}

export default Controllers