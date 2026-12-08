import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::index
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:20
 * @route '/warehouses'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/warehouses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::index
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:20
 * @route '/warehouses'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::index
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:20
 * @route '/warehouses'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::index
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:20
 * @route '/warehouses'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::store
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:55
 * @route '/warehouses'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/warehouses',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::store
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:55
 * @route '/warehouses'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::store
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:55
 * @route '/warehouses'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::update
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:62
 * @route '/warehouses/{warehouse}'
 */
export const update = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/warehouses/{warehouse}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::update
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:62
 * @route '/warehouses/{warehouse}'
 */
update.url = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { warehouse: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { warehouse: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    warehouse: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        warehouse: typeof args.warehouse === 'object'
                ? args.warehouse.id
                : args.warehouse,
                }

    return update.definition.url
            .replace('{warehouse}', parsedArgs.warehouse.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::update
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:62
 * @route '/warehouses/{warehouse}'
 */
update.put = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::update
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:62
 * @route '/warehouses/{warehouse}'
 */
update.patch = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::toggle
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:69
 * @route '/warehouses/{warehouse}/toggle'
 */
export const toggle = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/warehouses/{warehouse}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::toggle
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:69
 * @route '/warehouses/{warehouse}/toggle'
 */
toggle.url = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { warehouse: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { warehouse: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    warehouse: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        warehouse: typeof args.warehouse === 'object'
                ? args.warehouse.id
                : args.warehouse,
                }

    return toggle.definition.url
            .replace('{warehouse}', parsedArgs.warehouse.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Warehouses\Http\Controllers\WarehouseController::toggle
 * @see app/Modules/Warehouses/Http/Controllers/WarehouseController.php:69
 * @route '/warehouses/{warehouse}/toggle'
 */
toggle.patch = (args: { warehouse: number | { id: number } } | [warehouse: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const warehouses = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default warehouses