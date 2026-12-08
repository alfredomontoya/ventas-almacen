import UserPreferencesController from './UserPreferencesController'
import CompanySettingsController from './CompanySettingsController'
const Controllers = {
    UserPreferencesController: Object.assign(UserPreferencesController, UserPreferencesController),
CompanySettingsController: Object.assign(CompanySettingsController, CompanySettingsController),
}

export default Controllers