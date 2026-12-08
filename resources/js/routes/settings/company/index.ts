import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::edit
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:17
 * @route '/settings/company'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/settings/company',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::edit
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:17
 * @route '/settings/company'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::edit
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:17
 * @route '/settings/company'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::edit
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:17
 * @route '/settings/company'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::update
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:31
 * @route '/settings/company'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/settings/company',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::update
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:31
 * @route '/settings/company'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Settings\Http\Controllers\CompanySettingsController::update
 * @see app/Modules/Settings/Http/Controllers/CompanySettingsController.php:31
 * @route '/settings/company'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})
const company = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default company