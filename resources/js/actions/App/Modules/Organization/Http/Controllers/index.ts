import AreaController from './AreaController'
import PositionController from './PositionController'
const Controllers = {
    AreaController: Object.assign(AreaController, AreaController),
PositionController: Object.assign(PositionController, PositionController),
}

export default Controllers