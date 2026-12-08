import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::edit
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:19
 * @route '/settings/preferences'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/settings/preferences',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::edit
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:19
 * @route '/settings/preferences'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::edit
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:19
 * @route '/settings/preferences'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::edit
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:19
 * @route '/settings/preferences'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::update
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:40
 * @route '/settings/preferences'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/settings/preferences',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::update
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:40
 * @route '/settings/preferences'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::update
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:40
 * @route '/settings/preferences'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::reset
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:49
 * @route '/settings/preferences'
 */
export const reset = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: reset.url(options),
    method: 'delete',
})

reset.definition = {
    methods: ["delete"],
    url: '/settings/preferences',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::reset
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:49
 * @route '/settings/preferences'
 */
reset.url = (options?: RouteQueryOptions) => {
    return reset.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Settings\Http\Controllers\UserPreferencesController::reset
 * @see app/Modules/Settings/Http/Controllers/UserPreferencesController.php:49
 * @route '/settings/preferences'
 */
reset.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: reset.url(options),
    method: 'delete',
})
const preferences = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
reset: Object.assign(reset, reset),
}

export default preferences