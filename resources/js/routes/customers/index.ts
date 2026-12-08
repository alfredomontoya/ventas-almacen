import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::index
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:21
 * @route '/customers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/customers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::index
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:21
 * @route '/customers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::index
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:21
 * @route '/customers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::index
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:21
 * @route '/customers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::store
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:56
 * @route '/customers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/customers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::store
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:56
 * @route '/customers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::store
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:56
 * @route '/customers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::update
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:66
 * @route '/customers/{customer}'
 */
export const update = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/customers/{customer}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::update
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:66
 * @route '/customers/{customer}'
 */
update.url = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { customer: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { customer: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    customer: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        customer: typeof args.customer === 'object'
                ? args.customer.id
                : args.customer,
                }

    return update.definition.url
            .replace('{customer}', parsedArgs.customer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::update
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:66
 * @route '/customers/{customer}'
 */
update.put = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::update
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:66
 * @route '/customers/{customer}'
 */
update.patch = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::toggle
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:91
 * @route '/customers/{customer}/toggle'
 */
export const toggle = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/customers/{customer}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::toggle
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:91
 * @route '/customers/{customer}/toggle'
 */
toggle.url = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { customer: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { customer: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    customer: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        customer: typeof args.customer === 'object'
                ? args.customer.id
                : args.customer,
                }

    return toggle.definition.url
            .replace('{customer}', parsedArgs.customer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Customers\Http\Controllers\CustomerController::toggle
 * @see app/Modules/Customers/Http/Controllers/CustomerController.php:91
 * @route '/customers/{customer}/toggle'
 */
toggle.patch = (args: { customer: number | { id: number } } | [customer: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const customers = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default customers