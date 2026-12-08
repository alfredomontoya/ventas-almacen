import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::index
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:22
 * @route '/areas'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/areas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::index
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:22
 * @route '/areas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::index
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:22
 * @route '/areas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::index
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:22
 * @route '/areas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::store
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:44
 * @route '/areas'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/areas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::store
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:44
 * @route '/areas'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::store
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:44
 * @route '/areas'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::update
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:51
 * @route '/areas/{area}'
 */
export const update = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/areas/{area}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::update
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:51
 * @route '/areas/{area}'
 */
update.url = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        area: typeof args.area === 'object'
                ? args.area.id
                : args.area,
                }

    return update.definition.url
            .replace('{area}', parsedArgs.area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::update
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:51
 * @route '/areas/{area}'
 */
update.put = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::update
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:51
 * @route '/areas/{area}'
 */
update.patch = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::toggle
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:58
 * @route '/areas/{area}/toggle'
 */
export const toggle = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/areas/{area}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::toggle
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:58
 * @route '/areas/{area}/toggle'
 */
toggle.url = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        area: typeof args.area === 'object'
                ? args.area.id
                : args.area,
                }

    return toggle.definition.url
            .replace('{area}', parsedArgs.area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\AreaController::toggle
 * @see app/Modules/Organization/Http/Controllers/AreaController.php:58
 * @route '/areas/{area}/toggle'
 */
toggle.patch = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const areas = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default areas