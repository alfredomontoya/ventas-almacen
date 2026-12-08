import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::index
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:16
 * @route '/vehicle-types'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/vehicle-types',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::index
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:16
 * @route '/vehicle-types'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::index
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:16
 * @route '/vehicle-types'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::index
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:16
 * @route '/vehicle-types'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::store
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:23
 * @route '/vehicle-types'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/vehicle-types',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::store
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:23
 * @route '/vehicle-types'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::store
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:23
 * @route '/vehicle-types'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::update
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:30
 * @route '/vehicle-types/{vehicleType}'
 */
export const update = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/vehicle-types/{vehicleType}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::update
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:30
 * @route '/vehicle-types/{vehicleType}'
 */
update.url = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vehicleType: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vehicleType: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vehicleType: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vehicleType: typeof args.vehicleType === 'object'
                ? args.vehicleType.id
                : args.vehicleType,
                }

    return update.definition.url
            .replace('{vehicleType}', parsedArgs.vehicleType.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::update
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:30
 * @route '/vehicle-types/{vehicleType}'
 */
update.put = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::update
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:30
 * @route '/vehicle-types/{vehicleType}'
 */
update.patch = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::toggle
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:38
 * @route '/vehicle-types/{vehicleType}/toggle'
 */
export const toggle = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/vehicle-types/{vehicleType}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::toggle
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:38
 * @route '/vehicle-types/{vehicleType}/toggle'
 */
toggle.url = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vehicleType: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vehicleType: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vehicleType: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vehicleType: typeof args.vehicleType === 'object'
                ? args.vehicleType.id
                : args.vehicleType,
                }

    return toggle.definition.url
            .replace('{vehicleType}', parsedArgs.vehicleType.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Catalog\Http\Controllers\VehicleTypeController::toggle
 * @see app/Modules/Catalog/Http/Controllers/VehicleTypeController.php:38
 * @route '/vehicle-types/{vehicleType}/toggle'
 */
toggle.patch = (args: { vehicleType: number | { id: number } } | [vehicleType: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const vehicleTypes = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default vehicleTypes