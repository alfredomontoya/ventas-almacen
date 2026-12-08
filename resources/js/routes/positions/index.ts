import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::index
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:23
 * @route '/positions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/positions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::index
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:23
 * @route '/positions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::index
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:23
 * @route '/positions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::index
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:23
 * @route '/positions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::store
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:48
 * @route '/positions'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/positions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::store
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:48
 * @route '/positions'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::store
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:48
 * @route '/positions'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::update
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:55
 * @route '/positions/{position}'
 */
export const update = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/positions/{position}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::update
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:55
 * @route '/positions/{position}'
 */
update.url = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { position: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { position: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    position: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        position: typeof args.position === 'object'
                ? args.position.id
                : args.position,
                }

    return update.definition.url
            .replace('{position}', parsedArgs.position.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::update
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:55
 * @route '/positions/{position}'
 */
update.put = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::update
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:55
 * @route '/positions/{position}'
 */
update.patch = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::toggle
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:62
 * @route '/positions/{position}/toggle'
 */
export const toggle = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/positions/{position}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::toggle
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:62
 * @route '/positions/{position}/toggle'
 */
toggle.url = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { position: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { position: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    position: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        position: typeof args.position === 'object'
                ? args.position.id
                : args.position,
                }

    return toggle.definition.url
            .replace('{position}', parsedArgs.position.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Organization\Http\Controllers\PositionController::toggle
 * @see app/Modules/Organization/Http/Controllers/PositionController.php:62
 * @route '/positions/{position}/toggle'
 */
toggle.patch = (args: { position: number | { id: number } } | [position: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const positions = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default positions