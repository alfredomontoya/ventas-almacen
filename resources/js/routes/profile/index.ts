import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::show
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:19
 * @route '/profile'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::show
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:19
 * @route '/profile'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::show
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:19
 * @route '/profile'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::show
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:19
 * @route '/profile'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::update
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:40
 * @route '/profile'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/profile',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::update
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:40
 * @route '/profile'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::update
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:40
 * @route '/profile'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::password
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:47
 * @route '/profile/password'
 */
export const password = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: password.url(options),
    method: 'put',
})

password.definition = {
    methods: ["put"],
    url: '/profile/password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::password
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:47
 * @route '/profile/password'
 */
password.url = (options?: RouteQueryOptions) => {
    return password.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::password
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:47
 * @route '/profile/password'
 */
password.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: password.url(options),
    method: 'put',
})

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::theme
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:54
 * @route '/profile/theme'
 */
export const theme = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: theme.url(options),
    method: 'put',
})

theme.definition = {
    methods: ["put"],
    url: '/profile/theme',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::theme
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:54
 * @route '/profile/theme'
 */
theme.url = (options?: RouteQueryOptions) => {
    return theme.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Auth\Http\Controllers\ProfileController::theme
 * @see app/Modules/Auth/Http/Controllers/ProfileController.php:54
 * @route '/profile/theme'
 */
theme.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: theme.url(options),
    method: 'put',
})
const profile = {
    show: Object.assign(show, show),
update: Object.assign(update, update),
password: Object.assign(password, password),
theme: Object.assign(theme, theme),
}

export default profile