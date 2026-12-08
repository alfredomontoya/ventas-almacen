import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::index
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:20
 * @route '/suppliers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/suppliers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::index
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:20
 * @route '/suppliers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::index
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:20
 * @route '/suppliers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::index
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:20
 * @route '/suppliers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::store
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:55
 * @route '/suppliers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/suppliers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::store
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:55
 * @route '/suppliers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::store
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:55
 * @route '/suppliers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::update
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:62
 * @route '/suppliers/{supplier}'
 */
export const update = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/suppliers/{supplier}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::update
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:62
 * @route '/suppliers/{supplier}'
 */
update.url = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { supplier: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { supplier: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    supplier: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        supplier: typeof args.supplier === 'object'
                ? args.supplier.id
                : args.supplier,
                }

    return update.definition.url
            .replace('{supplier}', parsedArgs.supplier.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::update
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:62
 * @route '/suppliers/{supplier}'
 */
update.put = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::update
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:62
 * @route '/suppliers/{supplier}'
 */
update.patch = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::toggle
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:70
 * @route '/suppliers/{supplier}/toggle'
 */
export const toggle = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/suppliers/{supplier}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::toggle
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:70
 * @route '/suppliers/{supplier}/toggle'
 */
toggle.url = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { supplier: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { supplier: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    supplier: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        supplier: typeof args.supplier === 'object'
                ? args.supplier.id
                : args.supplier,
                }

    return toggle.definition.url
            .replace('{supplier}', parsedArgs.supplier.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Suppliers\Http\Controllers\SupplierController::toggle
 * @see app/Modules/Suppliers/Http/Controllers/SupplierController.php:70
 * @route '/suppliers/{supplier}/toggle'
 */
toggle.patch = (args: { supplier: number | { id: number } } | [supplier: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const suppliers = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default suppliers